import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Link from "next/link";
import Support from "@/components/support";
import OtherAddons from "@/components/other-addons";
import { Metadata } from "next";
import Affiliate from "@/components/affiliate";
import { Coupon, showCoupon } from "@/components/coupon";

export const metadata: Metadata = {
  title: "Blender to Game Engine - Blender Addon",
  description:
    "Blender to Game Engine bundle: get Blender to Unity, Blender to Unreal, and Blender to Godot together and export your models to Unity, Unreal, and Godot with one click.",
};

export default function BlendertoGameEnginePage() {
  return (
    <div className="flex flex-col justify-center mx-auto gap-5 max-w-208">
      <Card>
        <CardHeader>
          <CardTitle>Introduction</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Blender-to-Game-Engine is a Blender add-on bundle that includes
            three of our popular add-ons: <span>Blender to Unity</span>,{" "}
            <span>Blender to Unreal</span>, and <span>Blender to Godot</span>.
            These add-ons allow you to export your Blender models to Unity,
            Unreal, and Godot engines with just one click. This bundle is
            perfect for game developers, architects, and 3D artists who want to
            streamline their export workflow. Available at a discounted price,
            you can save up to 35%. Get the Blender-to-Game-Engine bundle today
            and start exporting your models to Unity, Unreal, and Godot engines
            with ease!
          </CardDescription>
        </CardContent>
        {showCoupon && <Coupon />}
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>What will you get in the bundle?</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Addons</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">
                  <Link
                    href={
                      "https://superhivemarket.com/products/blender-to-unity"
                    }
                    target="_blank"
                    className="hover:underline"
                  >
                    Blender to Unity
                  </Link>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">
                  <Link
                    href={
                      "https://superhivemarket.com/products/blender-to-unreal"
                    }
                    target="_blank"
                    className="hover:underline"
                  >
                    Blender to Unreal
                  </Link>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">
                  <Link
                    href={
                      "https://superhivemarket.com/products/blender-to-godot"
                    }
                    target="_blank"
                    className="hover:underline"
                  >
                    Blender to Godot
                  </Link>
                </TableCell>
              </TableRow>
            </TableBody>
            <TableCaption>Save up to 35%</TableCaption>
          </Table>
        </CardContent>
      </Card>

      <Support />
      <OtherAddons />
      <Affiliate />
    </div>
  );
}
