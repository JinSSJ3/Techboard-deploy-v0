import Link from "next/link";
import { getArticles } from "./actions/articleActions";

export default async function Homemade_Apple() {
  const artilcles = await getArticles();

  return (
    <main className="">
      {/** TITULO */}
      <div className="flex flex-col justify-between items-center mb-8 gap-4">
        <h1 className="">Últimos articulos</h1>
        <Link href={"/submit"} className="">
          + Nuevo Articulo
        </Link>
      </div>
      {artilcles.length === 0 ? (
        <>Aún no hay artículos. Se el primero...</>
      ) : (
        <div className="flex flex-col justify-between items-center mb-8 gap-4">
          {artilcles.map((article) => (
            <article key={article.id} className="">
              <h2>
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className=""
                >
                  {article.title}
                </a>
              </h2>
              <div className="">
                <span className="">
                  {new Date(article.createdAt).toLocaleDateString()}
                </span>
                <span className="">------</span>
                <span className="">{article.url}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
