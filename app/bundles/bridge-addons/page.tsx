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
  title: "Bridge Addons - Blender Addon",
  description:
    "Bridge Addons bundle: get Fab Bridge, Megascans Bridge, and Cargo Bridge together and import your locally downloaded asset libraries directly into Blender.",
};

export default function AssetLibraryBridgesPage() {
  return (
    <div className="flex flex-col justify-center mx-auto gap-5 max-w-208">
      <Card>
        <CardHeader>
          <CardTitle>Introduction</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Bridge Addons is a Blender add-on bundle that includes{" "}
            <span>Fab Bridge</span>, <span>Megascans Bridge</span>, and{" "}
            <span>Cargo Bridge</span>. Each add-on browses a locally downloaded
            asset library inside Blender and imports models, materials,
            textures, plants, and HDRIs without leaving the 3D Viewport or
            Shader Editor.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            The add-ons do not download asset files from the internet. Assets
            must be downloaded first through the Epic Games Launcher, Quixel
            Bridge, or the Cargo desktop app.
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
                    href={"https://superhivemarket.com/products/fab-bridge"}
                    target="_blank"
                    className="hover:underline"
                  >
                    Fab Bridge
                  </Link>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">
                  <Link
                    href={
                      "https://superhivemarket.com/products/megascans-bridge"
                    }
                    target="_blank"
                    className="hover:underline"
                  >
                    Megascans Bridge
                  </Link>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">
                  <Link
                    href={"https://superhivemarket.com/products/cargo-bridge"}
                    target="_blank"
                    className="hover:underline"
                  >
                    Cargo Bridge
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
              <span className="font-medium text-foreground">Fab Bridge</span> —
              browses Quixel Megascans Fab assets downloaded through the Epic
              Games Launcher and imports 3D assets, plants, materials, decals,
              LODs and brushes.
            </li>
            <li>
              <span className="font-medium text-foreground">
                Megascans Bridge
              </span>{" "}
              — browses Megascans assets downloaded via Quixel Bridge and
              imports 3D assets, plants, surfaces, LODs and shader node groups.
            </li>
            <li>
              <span className="font-medium text-foreground">Cargo Bridge</span>{" "}
              — browses KitBash3D Cargo kits downloaded through the Cargo
              desktop app and imports models, materials, textures and HDRIs.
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
              Download assets through the Epic Games Launcher, Quixel Bridge or
              the Cargo desktop app.
            </li>
            <li>
              Set the library path in the add-on preferences under the{" "}
              <span className="text-foreground">Library</span> tab.
            </li>
            <li>
              Open the <span className="text-foreground">Fab Bridge</span>,{" "}
              <span className="text-foreground">M-Bridge</span> or{" "}
              <span className="text-foreground">C-Bridge</span> tab in the 3D
              Viewport sidebar.
            </li>
            <li>
              Filter or search a thumbnail grid, then import assets; materials
              and textures are also available in the Shader Editor.
            </li>
          </ol>
        </CardContent>
        <CardContent>
          <CardDescription>
            None of the add-ons download asset files from the internet — they
            import assets already in your local library.
          </CardDescription>
        </CardContent>
      </Card>

      <Support />
      <OtherAddons />
      <Affiliate />
    </div>
  );
}
