"use server";

import { revalidatePath } from "next/cache";

const artilcles = [
  {
    id: "1",
    title: "Clase 07 Next - Server actions",
    url: "https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app",
    createdAt: new Date(),
  },
];

export async function submitArticle(formData) {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  try {
    console.log("submitArticle formData", formData);
    const title = formData.get("title");
    const url = formData.get("url");
    const id = artilcles.length + 1;

    const errors = {};

    if (title.trim().length == 0) {
      errors.title = "Titulo no puede ser vacío";
    }

    if (!url.startsWith("http").length == 0) {
      errors.url = "Ingresar direción válida";
    }

    console.log("submitArticle", title, url, id);
    console.log("submitArticle errors", errors);
    if (Object.keys(errors) > 0) {
      return {
        success: false,
        message: "Por favor corrije los errores",
        errors: errors,
      };
    }

    const newArticle = {
      id,
      title,
      url,
      createdAt: new Date(),
    };

    artilcles.unshift(newArticle);

    revalidatePath("/");
    return {
      success: true,
      message: "¡Articulo publicado exitosamente!",
      errors: null,
    };
  } catch (error) {
    return {
      success: false,
      message: error,
      errors: null,
    };
  }
}

export async function getArticles() {
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return artilcles;
}
