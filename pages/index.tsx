import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

import Modal from "../components/Modal";
import { homeCopy } from "../content/home.copy";

const includedFeature = (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="8" cy="8" r="8" fill="#45B649" />
    <path
      d="M5.11438 8.11438L7 10L10.7712 6.22876"
      stroke="white"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const notIncludedFeature = (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g opacity="0.3">
      <circle cx="8" cy="8" r="8" fill="#7780A1" />
    </g>
    <path
      d="M5.11438 8.11438L7 10L10.7712 6.22876"
      stroke="white"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Index = () => {
  const dialog = useRef<any>();
  const copy = homeCopy;

  return (
    <>
      {/* Portada */}
      <section className="mt-[82px] bg-[url(/assets/images/portada-legalmed.jpg)] bg-cover bg-center bg-no-repeat text-white lg:mt-[106px]">
        <div className="container min-h-[440px] lg:min-h-[800px]">
          <div className="flex flex-col gap-7 pt-24 md:flex-row md:gap-0">
            <div className="space-y-5 pb-10 pt-24 text-center ltr:md:text-left rtl:md:text-right">
              <h5
                className="text-xl font-bold"
                style={{ textShadow: "1px 1px 2px rgba(0, 0, 0, 0.5);" }}
              >
                {copy.hero.eyebrow}
              </h5>
              <h2
                className="text-shadow-sm text-4xl font-black uppercase sm:text-6xl sm:leading-tight"
                style={{ textShadow: "1px 1px 2px rgba(0, 0, 0, 0.5);" }}
              >
                <span className="text-secondary">{copy.hero.titlePrefix}</span>{" "}
                {copy.hero.titleSuffix}
              </h2>
              <p
                className="text-xl font-semibold"
                style={{ textShadow: "1px 1px 2px rgba(0, 0, 0, 0.5);" }}
              >
                {copy.hero.description}
              </p>
              <a
                href={copy.hero.cta.href}
                className="btn rounded-md bg-white"
                target="_blank"
                rel="noreferrer"
              >
                {copy.hero.cta.label}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Por qué es importante */}
      <section className="pb-16 sm:px-6 sm:py-8">
        <div className="mx-auto max-w-[1440px] bg-black py-12 dark:bg-gray-dark sm:rounded-[32px] lg:py-24">
          <div className="container">
            <div className="flex flex-col items-center gap-6 lg:flex-row">
              <div className="flex-1 text-center ltr:md:text-left rtl:md:text-right">
                <div lang="es" className="heading mb-8 break-words">
                  <h4 className="!text-primary">{copy.importance.title}</h4>
                  <h6 className="mt-[18px] text-left !font-semibold !text-gray">
                    {copy.importance.description}
                  </h6>
                </div>
                <ul className="space-y-3">
                  {copy.importance.benefits.map((benefit) => (
                    <li key={benefit} className="flex gap-3 text-left">
                      <span className="text-primary">✓</span>
                      <span className="text-lg font-semibold text-white">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative flex-1 items-center justify-center overflow-hidden rounded-[25px]">
                <div className="absolute z-10 flex h-full w-full items-center justify-center">
                  {/* <button
                    type="button"
                    aria-label="Reproducir video"
                    className="group flex h-[75px] w-[75px] items-center justify-center rounded-full bg-white ring-[5px] ring-white/10 transition hover:bg-secondary"
                    onClick={() => dialog.current?.open()}
                  >
                    ▶
                  </button> */}
                </div>
                <img
                  src={copy.importance.image}
                  className="xl:h-[500px]"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Modal
        ref={dialog}
        width="100%"
        height="100%"
        closeByOverlay
        closeBtn
        closeStyle="floating"
        contentClass="pt-8 px-0 pb-0 !bg-transparent"
        closeBtnClass="!top-0 ltr:!right-0 rtl:!right-auto rtl:!left-0 !text-white !text-3xl"
        modal={false}
      >
        <div className="bg-black !p-4 dark:bg-gray-dark">
          <div className="relative aspect-video">
            <iframe
              className="absolute left-0 top-0 h-full w-full"
              src={copy.importance.videoUrl}
              allow="autoplay; fullscreen; encrypted-media;"
            />
          </div>
        </div>
      </Modal>

      {/* Quienes somos */}
      {/* <section
        className="bg-[url(/assets/images/service-bg.png)] bg-cover bg-center bg-no-repeat py-8 dark:bg-none lg:py-[70px]"
        id="about-us"
      >
        <div className="container">
          <div className="heading text-center">
            <h6>{copy.about.eyebrow}</h6>
            <h4>{copy.about.title}</h4>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {copy.about.cards.map((card) => (
              <div key={card.title} data-aos="fade-up" data-aos-duration="1000">
                <div className="group rounded-3xl border-2 border-white bg-white p-6 transition duration-500 hover:border-secondary hover:bg-secondary/20 dark:border-white/10 dark:bg-transparent dark:bg-gradient-to-b dark:from-white/[0.04] dark:to-transparent dark:!shadow-none dark:hover:bg-secondary">
                  <div className="flex h-14 w-14 items-center justify-center">
                    <img src={card.image} alt={card.alt} />
                  </div>
                  <span className="my-8 inline-block text-[22px] font-extrabold text-black dark:text-white dark:group-hover:text-black">
                    {card.title}
                  </span>
                  <h6 className="line-clamp-7 mb-10 text-base font-semibold transition dark:group-hover:text-black">
                    {card.text}
                  </h6>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* visión, misión y valores */}
      <section
        className="bg-[url(/assets/images/service-bg.png)] bg-cover bg-center bg-no-repeat py-8 dark:bg-none lg:py-[70px]"
        id="about-us"
      >
        <div className="container">
          <div className="heading text-center">
            <h6>{copy.vision.eyebrow}</h6>
            <h4>{copy.vision.title}</h4>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {copy.vision.cards.map((card) => (
              <div key={card.title} data-aos="fade-up" data-aos-duration="1000">
                <div className="group rounded-3xl border-2 border-white bg-white p-6 transition duration-500 hover:border-secondary hover:bg-secondary/20 dark:border-white/10 dark:bg-transparent dark:bg-gradient-to-b dark:from-white/[0.04] dark:to-transparent dark:!shadow-none dark:hover:bg-secondary">
                  <div className="flex h-14 w-14 items-center justify-center">
                    <img src={card.image} alt={card.alt} />
                  </div>
                  <span className="my-8 inline-block text-[22px] font-extrabold text-black dark:text-white dark:group-hover:text-black">
                    {card.title}
                  </span>
                  <h6 className="line-clamp-7 mb-10 text-base font-semibold transition dark:group-hover:text-black">
                    {card.text}
                  </h6>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section className="py-9 dark:!bg-none lg:py-[100px]" id="services">
        <div className="container">
          <div className="heading text-center ltr:lg:text-left rtl:lg:text-right">
            <h6>{copy.services.eyebrow}</h6>
            <h4>{copy.services.title}</h4>
          </div>
          <div className="projects grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {copy.services.items.map((service) => (
              <div key={service.title} className="project group block">
                <div
                  className="relative overflow-hidden rounded-3xl border border-transparent bg-white drop-shadow-[5px_10px_80px_rgba(119,128,161,0.15)] transition duration-500 hover:border-secondary hover:bg-secondary/20 dark:bg-gray-dark dark:drop-shadow-none"
                  data-aos="fade-up"
                  data-aos-duration="1000"
                >
                  {/* Image container */}
                  <div className="relative h-52 w-full overflow-hidden rounded-t-3xl">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-105 group-hover:brightness-150 group-hover:grayscale"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 flex translate-y-full items-center justify-center bg-white/80 p-6 transition-transform duration-500 ease-in-out group-hover:translate-y-0">
                      <p className="text-slate-800 translate-y-4 text-center text-sm font-medium leading-relaxed opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-hover:delay-200">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Title */}
                  <div className="p-5 text-sm font-bold">
                    <h6 className="mb-1 text-black dark:text-white">
                      {service.title}
                    </h6>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-white/60 to-transparent py-14 dark:from-white/[0.02] lg:py-[100px]">
        <div className="container">
          <div className="heading text-center">
            <h6>{copy.subscription.eyebrow}</h6>
            <h4>{copy.subscription.title}</h4>
          </div>
          <div className="grid grid-cols-1 gap-[30px] md:grid-cols-2 lg:grid-cols-3">
            {copy.subscription.plans.map((plan) => (
              <div
                key={plan.name}
                className="group flex flex-col rounded-3xl border-2 border-primary bg-white p-6 px-4 transition hover:bg-primary hover:drop-shadow-[-10px_30px_70px_rgba(40,38,77,0.25)] dark:border-white/10 dark:bg-transparent dark:bg-gradient-to-b dark:from-white/[0.01] dark:to-transparent dark:drop-shadow-none dark:hover:border-gray-dark dark:hover:bg-gray-dark sm:px-6"
                data-aos="fade-up"
                data-aos-duration="1000"
              >
                <div className="mb-8">
                  <h3 className="text-[22px] font-black text-black dark:text-white">
                    Essential
                  </h3>
                  <p className="space-y-5 pb-0 pt-3 text-sm font-bold group-hover:text-white">
                    Ideal para médicos, odontólogos y profesionales
                    independientes que buscan prevención y respaldo continuo en
                    su consulta diaria.
                  </p>
                </div>
                <ul className="space-y-5 pb-7 text-sm font-bold group-hover:text-white">
                  <li className="flex items-center">
                    <div>{includedFeature}</div>
                    <p className="ltr:pl-3 rtl:pr-3">
                      Consultoría jurídica preventiva
                    </p>
                  </li>
                  <li className="flex items-center">
                    <div>{includedFeature}</div>
                    <p className="ltr:pl-3 rtl:pr-3">
                      Auditoría documental básica
                    </p>
                  </li>
                  <li className="flex items-center">
                    <div>{includedFeature}</div>
                    <p className="ltr:pl-3 rtl:pr-3">
                      Atención inicial ante reclamos
                    </p>
                  </li>
                  <li className="flex items-center">
                    <div>{includedFeature}</div>
                    <p className="ltr:pl-3 rtl:pr-3">Alertas Normativas</p>
                  </li>
                  {/* <li className="flex items-center">
                    <div>{notIncludedFeature}</div>
                    <p className="ltr:pl-3 rtl:pr-3">Advanced Search</p>
                  </li>
                  <li className="flex items-center">
                    <div>{notIncludedFeature}</div>
                    <p className="ltr:pl-3 rtl:pr-3">No attribution required</p>
                  </li>
                  <li className="flex items-center">
                    <div>{notIncludedFeature}</div>
                    <p className="ltr:pl-3 rtl:pr-3">Browse with no ads</p>
                  </li> */}
                </ul>
                <div className="mt-auto border-t-2 border-[#BBC0D0]/50 pt-7">
                  <div className="mb-3 flex flex-col items-center justify-center sm:flex-row sm:justify-between">
                    <div className="relative mb-2 text-lg font-extrabold before:absolute before:top-1/2 before:h-2.5 before:w-2.5 before:-translate-y-1/2 before:rounded-full before:bg-primary group-hover:text-white group-hover:before:bg-white sm:mb-0 ltr:pl-5 ltr:before:left-0 rtl:pr-5 rtl:before:right-0">
                      Mensual
                    </div>
                    <Link
                      href="#"
                      className="btn text-xl text-white group-hover:bg-white group-hover:text-primary dark:text-black xl:w-44"
                    >
                      S/600.00
                      <small className="text-xs lowercase">/mes</small>
                    </Link>
                  </div>
                  <span className="block text-center text-sm font-bold text-black dark:text-white sm:pr-5 ltr:sm:text-right rtl:sm:text-left">
                    Facturado cada mes
                  </span>
                </div>
              </div>
            ))}
            <div
              className="group flex flex-col rounded-3xl border-2 border-secondary bg-white p-6 px-4 transition hover:bg-secondary hover:drop-shadow-[-10px_30px_70px_rgba(40,38,77,0.25)] dark:border-white/10 dark:bg-transparent dark:bg-gradient-to-b dark:from-white/[0.01] dark:to-transparent dark:drop-shadow-none dark:hover:border-gray-dark dark:hover:bg-gray-dark sm:px-6"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              <div className="relative mb-8">
                <div>
                  <h3 className="text-[22px] font-black text-black dark:text-white">
                    Pro
                  </h3>
                  <div className="group-hover:white/10 absolute top-2 -translate-y-1/2 rounded-xl bg-secondary/10 px-4 py-2 text-xs font-black text-secondary group-hover:bg-white group-hover:text-black ltr:right-0 rtl:left-0">
                    MÁS CONTRATADO
                  </div>
                  <p className="space-y-5 pb-0 pt-3 text-sm font-bold group-hover:text-white">
                    Diseñado para especialistas quirúrgicos, médicos con alta
                    demanda de atención y consultorios privados que requieren
                    cobertura activa ante procedimientos.
                  </p>
                </div>
              </div>
              <ul className="space-y-5 pb-7 text-sm font-bold group-hover:text-white">
                <li className="flex items-center">
                  <div>{includedFeature}</div>
                  <p className="ltr:pl-3 rtl:pr-3">
                    Todo lo de Essential, además de:
                  </p>
                </li>
                <li className="flex items-center">
                  <div>{includedFeature}</div>
                  <p className="ltr:pl-3 rtl:pr-3">
                    Auditoría clínica y administrativa
                  </p>
                </li>
                <li className="flex items-center">
                  <div>{includedFeature}</div>
                  <p className="ltr:pl-3 rtl:pr-3">
                    Defensa en procesos administrativos y éticos
                  </p>
                </li>
                <li className="flex items-center">
                  <div>{includedFeature}</div>
                  <p className="ltr:pl-3 rtl:pr-3">Gestión de crisis</p>
                </li>
                <li className="flex items-center">
                  <div>{includedFeature}</div>
                  <p className="ltr:pl-3 rtl:pr-3">
                    Tarifa preferencial en procesos judiciales
                  </p>
                </li>
              </ul>
              <div className="mt-auto border-t-2 border-[#BBC0D0]/50 pt-7">
                <div className="mb-3 flex flex-col items-center justify-center sm:flex-row sm:justify-between">
                  <div className="relative mb-2 text-lg font-extrabold before:absolute before:top-1/2 before:h-2.5 before:w-2.5 before:-translate-y-1/2 before:rounded-full before:bg-secondary group-hover:text-white group-hover:before:bg-white sm:mb-0 ltr:pl-5 ltr:before:left-0 rtl:pr-5 rtl:before:right-0">
                    Anual
                  </div>
                  <Link
                    href="#"
                    className="btn bg-secondary text-xl text-white group-hover:bg-white group-hover:text-secondary dark:text-black xl:w-44"
                  >
                    S/800
                    <small className="text-xs lowercase">/mes</small>
                  </Link>
                </div>
                <span className="block text-center text-sm font-bold text-black dark:text-white sm:pr-5 ltr:sm:text-right rtl:sm:text-left">
                  S/9,600 cada año
                </span>
              </div>
            </div>
            <div
              className="group flex flex-col rounded-3xl border-2 border-black bg-white p-6 px-4 transition hover:bg-black hover:drop-shadow-[-10px_30px_70px_rgba(40,38,77,0.25)] dark:border-white/10 dark:bg-transparent dark:bg-gradient-to-b dark:from-white/[0.01] dark:to-transparent dark:drop-shadow-none dark:hover:border-gray-dark dark:hover:bg-gray-dark sm:px-6"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              <div className="mb-8">
                <h3 className="text-[22px] font-black text-black group-hover:text-white dark:text-white">
                  Elite
                </h3>
                <p className="space-y-5 pb-0 pt-3 text-sm font-bold group-hover:text-white">
                  Blindaje 360° para clínicas, policlínicos, laboratorios,
                  centros odontológicos y establecimientos de salud.
                </p>
              </div>
              <ul className="space-y-5 pb-7 text-sm font-bold group-hover:text-white">
                <li className="flex items-center">
                  <div>{includedFeature}</div>
                  <p className="ltr:pl-3 rtl:pr-3">
                    Todo lo de Pro, además de:
                  </p>
                </li>
                <li className="flex items-center">
                  <div>{includedFeature}</div>
                  <p className="ltr:pl-3 rtl:pr-3">
                    Acompañamiento en fiscalizaciones
                  </p>
                </li>
                <li className="flex items-center">
                  <div>{includedFeature}</div>
                  <p className="ltr:pl-3 rtl:pr-3">Patrocinio legal completo</p>
                </li>
                <li className="flex items-center">
                  <div>{includedFeature}</div>
                  <p className="ltr:pl-3 rtl:pr-3">Capacitación In-House</p>
                </li>
                <li className="flex items-center">
                  <div>{includedFeature}</div>
                  <p className="ltr:pl-3 rtl:pr-3">Soporte Emergencia 24/7</p>
                </li>
              </ul>
              <div className="mt-auto border-t-2 border-[#BBC0D0]/50 pt-7">
                <div className="mb-3 flex flex-col items-center justify-center sm:flex-row sm:justify-between">
                  <div className="relative mb-2 text-lg font-extrabold before:absolute before:top-1/2 before:h-2.5 before:w-2.5 before:-translate-y-1/2 before:rounded-full before:bg-black group-hover:text-gray group-hover:before:bg-white sm:mb-0 ltr:pl-5 ltr:before:left-0 rtl:pr-5 rtl:before:right-0">
                    Anual
                  </div>
                  <Link
                    href="#"
                    className="btn bg-black text-xl text-white group-hover:bg-white group-hover:text-black xl:w-44"
                  >
                    S/11,999
                  </Link>
                </div>
                <span className="block text-center text-sm font-bold text-black group-hover:text-white dark:text-white sm:pr-5 ltr:sm:text-right rtl:sm:text-left">
                  Facturado una única vez
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* mirada especializada */}
      <section
        className="bg-[url(/assets/images/team-bg.png)] bg-cover bg-center bg-no-repeat py-9 dark:bg-black/50 lg:py-[100px]"
        id="team"
      >
        <div className="container">
          <div className="heading text-center">
            <h6>{copy.team.eyebrow}</h6>
            <h4>{copy.team.title}</h4>
            <p>{copy.team.description}</p>
          </div>
          <div className="grid gap-8 sm:grid-cols-3 lg:grid-cols-3">
            {copy.team.members.map((member) => (
              <div
                key={member.name}
                className="group cursor-pointer text-center"
              >
                <div className="relative h-[280px] rounded-3xl transition-all duration-500 group-hover:shadow-[0_0_25px_#979797]">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full rounded-3xl object-cover object-top"
                  />
                </div>
                <h4 className="pb-2 pt-5 text-xl font-extrabold text-black transition duration-500 group-hover:text-secondary dark:text-white">
                  {member.name}
                </h4>
                <h6 className="text-sm font-bold">{member.role}</h6>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Noticias */}
      {/* <section className="py-8 lg:py-10" id="news">
        <div className="container">
          <div className="flex items-center gap-3">
            <div className="h-[30px] w-[5px] bg-secondary" />
            <h5 className="text-2xl font-extrabold text-black dark:text-white">
              {copy.news.title}
            </h5>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {copy.news.items.map((item) => (
              <article
                key={item.title}
                className="group relative min-h-[300px] overflow-hidden rounded-[10px]"
              >
                <div className="absolute inset-0 z-[1] bg-gradient-to-b from-transparent to-black" />
                <img
                  src={item.image}
                  className="absolute h-full w-full object-cover duration-200 group-hover:scale-110"
                  alt={item.title}
                />
                <h5 className="absolute left-5 top-5 z-[2] rounded bg-primary px-2.5 py-1 text-[12px] font-extrabold text-white">
                  {item.location}
                </h5>
                <div className="absolute bottom-4 left-5 right-5 z-[2] text-white">
                  <a
                    href={item.href}
                    className="text-[19px] font-bold duration-200 hover:text-secondary"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.title}
                  </a>
                  {"description" in item && item.description ? (
                    <p className="my-3 text-sm font-semibold">
                      {item.description}
                    </p>
                  ) : null}
                  <p className="mt-3 text-[13px] font-semibold">{item.date}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section> */}

      {/* Contacto */}
      <section className="pb-9 lg:py-[60px]" id="contact">
        <div className="container">
          <div className="heading text-center ltr:lg:text-left rtl:lg:text-right">
            <h4 className="sm:!leading-[50px]">{copy.contact.title}</h4>
          </div>

          <div className="mb-10 grid gap-[30px] md:grid-cols-3">
            <div className="rounded-[32px] bg-white px-4 py-6 dark:bg-gray-dark md:p-7">
              <a
                href={copy.contact.phone.href}
                className="font-bold text-black dark:text-white"
              >
                <span className="block text-[22px]">
                  {copy.contact.phone.label}
                </span>
                {copy.contact.phone.display}
              </a>
            </div>

            <div className="rounded-[32px] bg-white px-4 py-6 dark:bg-gray-dark md:p-7">
              <a
                href={copy.contact.email.href}
                className="font-bold text-black dark:text-white"
              >
                <span className="block text-[22px]">
                  {copy.contact.email.label}
                </span>
                {copy.contact.email.display}
              </a>
            </div>

            <div className="rounded-[32px] bg-white px-4 py-6 dark:bg-gray-dark md:p-7">
              <span className="text-[22px] font-bold">
                {copy.contact.socialTitle}
              </span>
              <div className="mt-4 flex gap-3">
                {copy.contact.social.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      src={social.icon}
                      alt={social.name}
                      className="h-6 w-auto"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <iframe
            title="map"
            id="gmap-canvas"
            width="100%"
            height="320px"
            src={copy.contact.mapUrl}
          />
        </div>
      </section>
      <div className="fixed bottom-5 left-5 z-10">
        <div className="bottom-5 z-10 mb-2 block bg-white p-1">
          <span className="text-xs leading-4">
            <p>Solicita una evaluación</p>
            <p>
              <strong>¡Escríbenos!</strong>
            </p>
          </span>
        </div>
        <Link
          href="https://api.whatsapp.com/send?phone=51973799019&text=Hola%20quisiera%20una%20evaluación%20preventiva"
          target="_blank"
          id="message-whatsapp"
        >
          <div className="duration-50 group flex h-14 w-14 items-center justify-center transition">
            <Image
              src="/assets/images/whatsapp-button.png"
              alt="whatsapp"
              width={60}
              height={60}
            />
          </div>
        </Link>
      </div>
    </>
  );
};

export default Index;
