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
  title: "Material Addons (Quick Decal & Quick Baker) - Blender Addon",
  description:
    "Material Addons bundle: get Quick Decal and Quick Baker together to add layered decals without extra geometry and bake PBR texture sets in Blender.",
};

export default function MaterialToolsPage() {
  return (
    <div className="flex flex-col justify-center mx-auto gap-5 max-w-208">
      <Card>
        <CardHeader>
          <CardTitle>Introduction</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Material Addons is a Blender add-on bundle that includes{" "}
            <span>Quick Decal</span> and <span>Quick Baker</span>. Add decals
            and surfaces to your models without extra geometry, stack them as
            layers, then bake the result into reusable PBR texture sets. The two
            add-ons cover the material workflow from placement to baked maps.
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
                    href="https://superhivemarket.com/products/quick-decal"
                    target="_blank"
                    className="hover:underline"
                  >
                    Quick Decal
                  </Link>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">
                  <Link
                    href="https://superhivemarket.com/products/quick-baker"
                    target="_blank"
                    className="hover:underline"
                  >
                    Quick Baker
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
              <span className="font-medium text-foreground">Quick Decal</span> —
              adds image and PBR decals with a controller empty, with layers,
              masks, blend modes and projection in EEVEE and Cycles.
            </li>
            <li>
              <span className="font-medium text-foreground">Quick Baker</span> —
              bakes objects and materials into texture sets with auto cage, auto
              UDIM, high-to-low groups, node bake and live map previews.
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
              Install both add-ons and open the{" "}
              <span className="text-foreground">Q-Decal</span> or{" "}
              <span className="text-foreground">Q-Baker</span> tab in the 3D
              Viewport sidebar.
            </li>
            <li>
              Select a mesh with an active material and add a decal or surface
              from the Q-Decal asset browser; place it with a click or project
              it with Alt + click.
            </li>
            <li>
              Adjust blend, placement, maps and masks on the active layer, or
              group layers into a Layer Set for selected materials.
            </li>
            <li>
              In Q-Baker, create a BakeGroup, add the maps you need and press
              Bake; decal layers can be baked into textures as well.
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
