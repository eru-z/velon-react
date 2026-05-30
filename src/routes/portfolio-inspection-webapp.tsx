import { createFileRoute } from "@tanstack/react-router";
import ClientPage from "../components/ClientPage";

const html = `<div id="magic-cursor"><div id="cursor"></div></div>

	<div class="main">
		<header id="header">
			<nav class="navbar navbar-expand">
				<div class="container header">
					<div class="magnetic">
						<a class="navbar-brand" href="/">
							<img src="/assets/img/velon-logo.png" alt="Velon Logo" style="height: 48px; width: auto;" />
						</a>
					</div>
					<div class="ms-auto"></div>
					<ul class="navbar-nav items d-none d-md-block">
						<li class="nav-item"><a href="/" class="nav-link">Home</a></li>
						<li class="nav-item"><a href="/portfolio" class="nav-link active">Works</a></li>
						<li class="nav-item"><a href="/about" class="nav-link">About</a></li>
						<li class="nav-item"><a href="/contact" class="nav-link">Contact</a></li>
					</ul>
				</div>
			</nav>
			<div id="navbar-main" class="main"></div>
		</header>

		<div id="main-wrapper" class="main-wrapper">
			<section class="content">
				<div class="container">
					<div class="row justify-content-between">
						<div class="col-12 col-lg-5">
							<div class="heading">
								<div class="portfolio-meta d-flex align-items-center">
									<div class="portfolio-terms">
										<a class="terms" href="#">Web App</a>
										<a class="terms" href="#">Full‑Stack</a>
									</div>
									<span class="date">2023–2024</span>
								</div>
								<h2>Municipality Inspection System </h2>
								<p>A secure web application that digitized the municipal inspection process across North Macedonia. I worked on both the frontend and backend to streamline workflows, making inspections faster and more efficient. The platform also features a citizen e‑reporting system, enabling residents to report issues such as pollution or city infrastructure problems. Reports are visible to the inspection council in real time, allowing them to review, track, and resolve cases more effectively.</p>
							</div>
						</div>
						<div class="col-12 col-lg-6 items portfolio-meta mt-3 mt-md-0">
							<div class="task">
								<h6 class="title mb-3">Role/Services</h6>
								<span class="details">Full‑stack development, workflow design, secure reporting, dashboards, and integrations.</span>
							</div>
							<div class="content item d-flex flex-column flex-md-row justify-content-between">
								<div class="role">
									<h6 class="title mt-0 mb-1 mb-md-3">Stack</h6>
									<div class="portfolio-terms">
										<a class="terms" href="#">React</a>
										<a class="terms" href="#">TypeScript</a>
										<a class="terms" href="#">Node.js</a>
										<a class="terms" href="#">Express</a>
										<a class="terms" href="#">PostgreSQL</a>
										<a class="terms" href="#">JWT/Auth</a>
									</div>
								</div>
								<div class="client my-3 my-md-0">
									<h6 class="title mt-0 mb-1 mb-md-3">Client</h6>
									<span>Municipal Inspection Council</span>
								</div>
								<div class="category">
									<h6 class="title mt-0 mb-1 mb-md-3">Category &amp; Year</h6>
									<span>GovTech &copy;2024</span>
								</div>
							</div>
							<div class="socials item">
								<a class="nav-link d-inline-flex swap-icon ms-0" href="#">— <i class="icon bi bi-arrow-right-short"></i></a>
							</div>
						</div>
					</div>
					<div class="row portfolio-content items">
						<div class="col-12">
							<div class="reveal-img item"><img src="/assets/img/inspection-webapp.png" alt="Inspection Web App Screenshot"></div>
						</div>
					</div>
				</div>
			</section>

			<section class="cta border-top border-light-subtle">
				<div class="container">
					<div class="row justify-content-center text-center">
						<div class="col-12 col-md-10 col-lg-7">
							<h2 class="title mb-0 mb-md-2">Let's Create Someting</h2>
							<div class="cta-text">
								<span class="line-item">Together</span>
								<span class="line"></span>
								<a class="btn magnetic-button" href="/contact">Get In Touch! <i class="icon bi bi-arrow-right ms-1"></i><span></span></a>
							</div>
							<div class="socials mt-5">
								<nav class="nav justify-content-center">
									<a class="nav-link swap-icon" href="#">Instagram <i class="icon rotate bi bi-arrow-right-short"></i></a>
									<a class="nav-link swap-icon" href="#">Twitter <i class="icon rotate bi bi-arrow-right-short"></i></a>
									<a class="nav-link swap-icon" href="#">Linkedin <i class="icon rotate bi bi-arrow-right-short"></i></a>
								</nav>
							</div>
						</div>
					</div>
				</div>
			</section>

			<footer class="footer-area">
				<div class="container">
					<div class="row">
						<div class="col-12">
							<div class="footer-content d-flex flex-wrap justify-content-center justify-content-md-between align-items-center py-4">
								<div class="copyright">&copy;2024 Brilio, All Rights Reserved By <a href="https://themeforest.net/user/theme_land" target="_blank">Themeland</a></div>
								<div id="scroll-to-top" class="scroll-to-top mt-3 mt-sm-0">
									<a href="#header" class="smooth-anchor">Scroll to Top</a>
								</div>
							</div>
						</div>
					</div>
				</div>
			</footer>
		</div>
	</div>`;

export const Route = createFileRoute("/portfolio-inspection-webapp")({
  ssr: false,
  component: () => <ClientPage html={html} />,
});
