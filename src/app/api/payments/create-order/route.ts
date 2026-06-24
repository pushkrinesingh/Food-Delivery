import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { razorpay } from "@/lib/razorpay";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { restaurantId, items, deliveryAddress } = await req.json();

    if (!restaurantId || !items || !Array.isArray(items) || items.length === 0 || !deliveryAddress) {
      return NextResponse.json({ error: "Missing required checkout parameters" }, { status: 400 });
    }

    // Verify prices and calculate totals from DB to prevent tampering
    const menuItemIds = items.map((item: { menuItemId: string }) => item.menuItemId);
    const dbMenuItems = await prisma.menuItem.findMany({
      where: { id: { in: menuItemIds } },
    });

    let subtotal = 0;
    for (const item of items) {
      const dbItem = dbMenuItems.find((m) => m.id === item.menuItemId);
      if (!dbItem) {
        return NextResponse.json({ error: `Menu item ${item.menuItemId} not found` }, { status: 400 });
      }
      subtotal += dbItem.price * item.quantity;
    }

    const deliveryFee = 40;
    const taxes = Math.round(subtotal * 0.05 * 100) / 100; // 5% GST
    const finalAmount = Math.round((subtotal + deliveryFee + taxes) * 100) / 100;

    const isMockKey =
      !process.env.RAZORPAY_KEY_ID ||
      process.env.RAZORPAY_KEY_ID.includes("yourkeyhere") ||
      !process.env.RAZORPAY_KEY_SECRET;

    if (isMockKey) {
      // Mock payment sandbox order
      const mockOrderId = "order_mock_" + Math.random().toString(36).substring(7);

      const dbOrder = await prisma.order.create({
        data: {
          userId: session.user.id,
          restaurantId,
          totalAmount: finalAmount,
          status: "PENDING",
          deliveryAddress,
          paymentStatus: "PENDING",
          razorpayOrderId: mockOrderId,
          orderItems: {
            create: items.map((item: { menuItemId: string; quantity: number; price: number }) => ({
              menuItemId: item.menuItemId,
              quantity: item.quantity,
              price: item.price,
            })),
          },
        },
      });

      return NextResponse.json({
        isMock: true,
        orderId: dbOrder.id,
        razorpayOrderId: mockOrderId,
        amount: finalAmount,
        currency: "INR",
        keyId: "mock_key",
      });
    } else {
      // Real Razorpay order
      const options = {
        amount: Math.round(finalAmount * 100), // Razorpay accepts in paise
        currency: "INR",
        receipt: `receipt_order_${Date.now()}`,
      };

      const rzpOrder = await razorpay.orders.create(options);

      const dbOrder = await prisma.order.create({
        data: {
          userId: session.user.id,
          restaurantId,
          totalAmount: finalAmount,
          status: "PENDING",
          deliveryAddress,
          paymentStatus: "PENDING",
          razorpayOrderId: rzpOrder.id,
          orderItems: {
            create: items.map((item: { menuItemId: string; quantity: number; price: number }) => ({
              menuItemId: item.menuItemId,
              quantity: item.quantity,
              price: item.price,
            })),
          },
        },
      });

      return NextResponse.json({
        isMock: false,
        orderId: dbOrder.id,
        razorpayOrderId: rzpOrder.id,
        amount: finalAmount,
        currency: "INR",
        keyId: process.env.RAZORPAY_KEY_ID,
      });
    }
  } catch (error) {
    console.error("Create order failed:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
