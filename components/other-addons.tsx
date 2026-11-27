import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Data } from "./data";
import Link from "next/link";
import Image from "next/image";

export default function OtherAddons({
  active,
  refParam,
}: {
  active?: boolean;
  refParam?: string;
}) {
  const refQuery = refParam ? `?ref=${encodeURIComponent(refParam)}` : "";
  return (
    <Card>
      <CardHeader>
        <CardTitle>Other Add-ons</CardTitle>
        <CardDescription>Other add-ons you might like.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 justify-items-center">
          {Data.map((item, index) => (
            <Link
              href={`https://superhivemarket.com${item.productURL.startsWith("/bundles/") ? "" : "/products"}${item.productURL}${refQuery}`}
              target="_blank"
              key={index}
              aria-label={item.title}
              className="relative block aspect-video w-full max-w-[250px]"
            >
              <Image
                src={item.imageURL}
                alt={item.title}
                fill
                sizes="(min-width: 768px) 250px, 50vw"
                className={`rounded-lg object-cover transition-all hover:scale-105 ${active ? "border-4 border-primary" : ""}`}
              />
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
