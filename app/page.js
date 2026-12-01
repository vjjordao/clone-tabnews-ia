import Confetti from "./confetti";

async function contarConteudosPublicados() {
  try {
    const resposta = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new",
      { next: { revalidate: 300 }, signal: AbortSignal.timeout(5000) },
    );

    if (!resposta.ok) throw new Error("A API do TabNews está indisponível.");

    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    if (!Number.isSafeInteger(total) || total < 0) {
      throw new Error("A API não retornou o total de conteúdos.");
    }

    return { total, indisponivel: false };
  } catch {
    return { total: null, indisponivel: true };
  }
}

export default async function Home() {
  const { total, indisponivel } = await contarConteudosPublicados();

  return (
    <main className="pagina">
      <Confetti />
      <section className="cartao" aria-labelledby="titulo">
        <span className="icone" aria-hidden="true">✦</span>
        <p className="sobretitulo">TabNews · em construção</p>
        <h1 id="titulo">Em Construção</h1>
        <p className="mensagem">Estamos neste exato momento reconstruindo o TabNews</p>
        <p className="total" aria-live="polite">
          {indisponivel
            ? "Não foi possível carregar o total de conteúdos agora."
            : <><strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados no TabNews</>}
        </p>
        <a className="link-oficial" href="https://www.tabnews.com.br/" target="_blank" rel="noreferrer">
          Acesse o site oficial <span aria-hidden="true">↗</span>
        </a>
      </section>
    </main>
  );
}
