import { Link, useParams } from 'react-router-dom';
import { concepts } from '../constants/content';

function DetailPage() {
	const { conceptSlug } = useParams();
	const concept = concepts.find((item) => item.slug === conceptSlug);

	if (!concept) {
		return (
			<section className="detail-page">
				<h1>Concepto no encontrado</h1>

				<Link to="/" className="btn btn--cyan">
					Volver al inicio
				</Link>
			</section>
		);
	}

	return (
		<section className="detail-page" aria-labelledby="detail-title">

			<header className="detail-hero">
				<div className="detail-hero__icon"></div>

				<div className="detail-hero__content">
					<p className="detail-hero__eyebrow">
						Conceptos clave
					</p>

					<h1
						className="detail-hero__title"
						id="detail-title"
					>
						{concept.title}
					</h1>

					<p className="detail-hero__description">
						{concept.detailDescription}
					</p>
				</div>
			</header>

			<section className="detail-content">

				<article className="detail-block">
					<h2>¿Qué es?</h2>

					<p>
						{concept.longDescription}
					</p>
				</article>

				<article className="detail-block">
					<h2>Aplicación en videojuegos</h2>

					<p>
						{concept.gameExample}
					</p>
				</article>

				<article className="detail-block">
					<h2>¿Por qué importa?</h2>

					<p>
						{concept.importance}
					</p>
				</article>

			</section>

			<footer className="detail-actions">

				<Link
					to="/"
					className="btn btn--outline-cyan"
				>
					Volver a conceptos
				</Link>

				<Link
					to="/"
					className="btn btn--cyan"
				>
					Inicio
				</Link>

			</footer>

		</section>
	);
}

export default DetailPage;