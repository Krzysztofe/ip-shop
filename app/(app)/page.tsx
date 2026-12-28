import Image from "next/image";
import { getPayload } from "payload";
import config from "@/payload.config";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const payload = await getPayload({ config });

  const { docs: products } = await payload.find({
    collection: "products",
    depth: 1,
  });

  return (
    <main>
      <div className="container">
        {products.map((product) => {
          const image = product.images?.[0];

          return (
            <div key={product.id}>
              <h2>{product.title}</h2>
              <p>{product.description}</p>
              <p>{product.price} zł</p>

              {image && typeof image === "object" && image.url && (
                <Image
                  src={image.url}
                  alt={image.alt || product.title}
                  width={image.width || 400}
                  height={image.height || 400}
                />
              )}
            </div>
          );
        })}
      </div>
    </main>
  );
}
