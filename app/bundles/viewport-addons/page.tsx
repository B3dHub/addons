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
  title:
    "Viewport Addons (Quick Measure, On-Screen Key & Camera Preview) - Blender Addon",
  description:
    "Viewport Addons bundle: get Quick Measure, On-Screen Key and Camera Preview together to measure in the viewport, show pressed keys, and preview the camera view while you work.",
};

export default function ViewportAddonsPage() {
  return (
    <div className="flex flex-col justify-center mx-auto gap-5 max-w-208">
      <Card>
        <CardHeader>
          <CardTitle>Introduction</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Viewport Addons is a Blender add-on bundle that includes{" "}
            <span>Quick Measure</span>, <span>On-Screen Key</span> and{" "}
            <span>Camera Preview</span>. Measure distances and angles directly
            in the 3D Viewport, show the keys and mouse buttons you press, and
            keep a live camera preview beside your scene. All three add-ons work
            inside the viewport without changing your workspace.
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
                    href="https://superhivemarket.com/products/quick-measure"
                    target="_blank"
                    className="hover:underline"
                  >
                    Quick Measure
                  </Link>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">
                  <Link
                    href="https://superhivemarket.com/products/on-screen-key"
                    target="_blank"
                    className="hover:underline"
                  >
                    On-Screen Key
                  </Link>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">
                  <Link
                    href="https://superhivemarket.com/products/camera-preview"
                    target="_blank"
                    className="hover:underline"
                  >
                    Camera Preview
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
              <span className="font-medium text-foreground">Quick Measure</span>{" "}
              — measures length, angles and wall thickness with snapping, axis
              locks and saved, editable viewport handles.
            </li>
            <li>
              <span className="font-medium text-foreground">On-Screen Key</span>{" "}
              — shows pressed keys and mouse buttons as a fading stack of
              operator-style boxes with native Blender icons.
            </li>
            <li>
              <span className="font-medium text-foreground">
                Camera Preview
              </span>{" "}
              — draws the camera view inside the 3D Viewport with viewport
              shading, movable and resizable, with composition guides.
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
              Install the add-ons. Quick Measure uses hotkeys, while On-Screen
              Key and Camera Preview have toggles in the 3D Viewport sidebar{" "}
              <span className="text-foreground">View</span> tab.
            </li>
            <li>
              Hold <span className="text-foreground">Alt</span> and drag with
              the left mouse button to measure; add Shift to save the
              measurement, Ctrl to snap, or drag the midpoint to make an angle.
            </li>
            <li>
              Toggle the On-Screen Key overlay with{" "}
              <span className="text-foreground">Shift + Alt + C</span> or from
              the viewport overlay guides to show input while you work.
            </li>
            <li>
              Enable the Camera Preview checkbox in the View tab or the overlay
              guides panel, then move, resize and pick a camera from the preview
              header.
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
