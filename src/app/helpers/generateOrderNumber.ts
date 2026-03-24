import { Prisma } from '@prisma/client';

export const generateOrderNumber = async (tx: Prisma.TransactionClient): Promise<string> => {
  const today = new Date();
  const year = today.getFullYear().toString().slice(-2);
  const month = (today.getMonth() + 1).toString().padStart(2, '0');

  const prefix = `ODRAPS${year}${month}`;

  const lastOrder = await tx.order.findFirst({
    where: { orderNumber: { startsWith: prefix } },
    orderBy: { createdAt: 'desc' },
    select: { orderNumber: true },
  });

  let sequence = 1;

  if (lastOrder?.orderNumber) {
    const lastSeq = parseInt(lastOrder.orderNumber.replace(prefix, ''), 10) || 0;
    sequence = lastSeq + 1;
  }

  return `${prefix}${sequence.toString().padStart(4, '0')}`;
};
