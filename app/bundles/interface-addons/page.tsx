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
  title: "Interface Addons (Quick Interface & Quick Theme) - Blender Addon",
  description:
    "Interface Addons bundle: get Quick Interface and Quick Theme together to rearrange Blender workspace areas with hotkeys and restyle the whole interface from one panel.",
};

export default function InterfaceAddonsPage() {
  return (
    <div className="flex flex-col justify-center mx-auto gap-5 max-w-208">
      <Card>
        <CardHeader>
          <CardTitle>Introduction</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Interface Addons is a Blender add-on bundle that includes{" "}
            <span>Quick Interface</span> and <span>Quick Theme</span>. Rearrange
            workspace areas with pie-menu hotkeys, then make the whole interface
            your own with a single color, adjustable roundness and automatic
            palettes. Together they cover layout and appearance without leaving
            Blender.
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
                    href="https://superhivemarket.com/products/quick-interface"
                    target="_blank"
                    className="hover:underline"
                  >
                    Quick Interface
                  </Link>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">
                  <Link
                    href="https://superhivemarket.com/products/quick-theme"
                    target="_blank"
                    className="hover:underline"
                  >
                    Quick Theme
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
              <span className="font-medium text-foreground">
                Quick Interface
              </span>{" "}
              — switches, splits, duplicates, joins and swaps workspace areas
              from pie menus on Space-based hotkeys.
            </li>
            <li>
              <span className="font-medium text-foreground">Quick Theme</span> —
              themes the interface, viewport, outliner and annotations from one
              panel, with widget roundness and Auto Theme palettes.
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
              Install both add-ons. Quick Interface is hotkey-driven; Quick
              Theme lives in the{" "}
              <span className="text-foreground">Q-Theme</span> tab of the 3D
              Viewport sidebar.
            </li>
            <li>
              Press <span className="text-foreground">Shift + Space</span> and
              pick an editor from the pie to switch the area under the cursor.
            </li>
            <li>
              Use <span className="text-foreground">Shift + Ctrl + Space</span>{" "}
              to split, <span className="text-foreground">Alt + Space</span> to
              duplicate, and{" "}
              <span className="text-foreground">Shift + Alt + Space</span> to
              join areas.
            </li>
            <li>
              In Q-Theme, set the Interface color and Roundness, theme the
              Viewport and Outliner, or enable Auto Theme for a fresh palette on
              every restart.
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
