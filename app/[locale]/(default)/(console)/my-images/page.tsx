import { getOrdersByPaidEmail, getOrdersByUserUuid } from "@/models/order";
import { getUserEmail, getUserUuid } from "@/services/user";

import { TableColumn } from "@/types/blocks/table";
import TableSlot from "@/components/console/slots/table";
import { Table as TableSlotType } from "@/types/slots/table";
import { getTranslations } from "next-intl/server";
import moment from "moment";
import { redirect } from "next/navigation";
import { getImagesByUserUuid } from "@/models/images";

export default async function () {
  const t = await getTranslations();

  const user_uuid = await getUserUuid();

  console.log(user_uuid);

  const images = await getImagesByUserUuid(user_uuid);

  const callbackUrl = `${process.env.NEXT_PUBLIC_WEB_URL}/my-orders`;
  if (!user_uuid) {
    redirect(`/auth/signin?callbackUrl=${encodeURIComponent(callbackUrl)}`);
  }

  const columns: TableColumn[] = [
    { name: "prompt", title: t("my_images.table.prompt") },
    {
      name: "img_url",
      title: t("my_images.table.img_url"),
      callback: (item: any) => (
        <img src={item.img_url} alt={item.prompt} width={100} height={100} />
      ),
    },
    { name: "status", title: t("my_images.table.status") },
    { name: "created_at", title: t("my_images.table.created_at") },
  ];

  const table: TableSlotType = {
    title: t("my_images.title"),
    description: t("my_images.description"),
    toolbar: {
      items: [],
    },
    columns: columns,
    data: images,
    empty_message: t("my_images.no_images"),
  };

  return <TableSlot {...table} />;
}
