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
  title: "Modeling Addons (Knife Circle & Quick Replace) - Blender Addon",
  description:
    "Modeling Addons bundle: get Knife Circle and Quick Replace together to cut precise circular shapes into meshes and swap objects from hotkey-driven categories.",
};

export default function ModelingToolsPage() {
  return (
    <div className="flex flex-col justify-center mx-auto gap-5 max-w-208">
      <Card>
        <CardHeader>
          <CardTitle>Introduction</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Modeling Addons is a Blender add-on bundle that includes{" "}
            <span>Knife Circle</span> and <span>Quick Replace</span>. Cut
            precise circular or star-shaped openings into selected meshes, then
            organize replacement objects into categories and cycle through them
            without leaving the 3D Viewport.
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
                    href="https://superhivemarket.com/products/knife-circle"
                    target="_blank"
                    className="hover:underline"
                  >
                    Knife Circle
                  </Link>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">
                  <Link
                    href="https://superhivemarket.com/products/quick-replace"
                    target="_blank"
                    className="hover:underline"
                  >
                    Quick Replace
                  </Link>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>What each add-on does</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            <li>
              <span className="font-medium text-foreground">Knife Circle</span>{" "}
              — projects precise circular and star cuts onto meshes in Object or
              Edit Mode with a live preview, orientation options and cut-through
              support.
            </li>
            <li>
              <span className="font-medium text-foreground">Quick Replace</span>{" "}
              — replaces the mesh of selected objects from category lists, with
              live scroll-based cycling, rotation hotkeys and single-user mesh
              copies.
            </li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Workflow</CardTitle>
          <CardDescription>How to use the bundle?</CardDescription>
        </CardHeader>
        <CardContent>
          <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
            <li>
              Install both add-ons. Knife Circle is a toolbar tool; Quick
              Replace lives in the{" "}
              <span className="text-foreground">Q-Replace</span> sidebar tab in
              Object Mode.
            </li>
            <li>
              Select one or more mesh objects, activate Knife Circle, click to
              set the center and move the mouse to set the radius. Confirm with
              Left Click to cut all selected meshes.
            </li>
            <li>
              In Q-Replace, create a category and add replacement meshes from
              the current selection or one by one.
            </li>
            <li>
              Select objects to replace and use Shift + Scroll or Ctrl + Scroll
              to cycle live through the category; Shift + Ctrl + Scroll switches
              categories.
            </li>
          </ol>
        </CardContent>
      </Card>

      <Support />
      <OtherAddons />
      <Affiliate />
    </div>
  );
}
