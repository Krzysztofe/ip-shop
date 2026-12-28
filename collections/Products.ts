import type { CollectionConfig } from "payload";

export const Products: CollectionConfig = {
  slug: "products",

  labels: {
    singular: "Produkt",
    plural: "Produkty",
  },

  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "price", "sizes", "variant"],
  },

  fields: [
    {
      name: "title",
      label: "Tytuł",
      type: "text",
      required: true,
    },
    {
      name: "description",
      label: "Opis produktu",
      type: "textarea",
      required: true,
    },
    {
      name: "price",
      label: "Cena (PLN)",
      type: "number",
      required: true,
      min: 0,
    },
    {
      name: "images",
      label: "Zdjęcia produktu",
      type: "upload",
      relationTo: "media",
      hasMany: true,
      required: false,
    },
    {
      name: "sizes",
      label: "Dostępne rozmiary",
      type: "select",
      hasMany: true,
      required: false,
      options: [
        { label: "S", value: "s" },
        { label: "M", value: "m" },
        { label: "L", value: "l" },
        { label: "XL", value: "xl" },
      ],
    },
    {
      name: "variant",
      label: "Wersja",
      type: "select",
      required: false,
      options: [
        { label: "Damska", value: "female" },
        { label: "Męska", value: "male" },
        { label: "Unisex", value: "unisex" },
      ],
    },
    {
      name: "material",
      label: "Opis materiału",
      type: "textarea",
      required: false,
    },
  ],
};
