import React from "react";
import { useParams, Link } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import SEO from "../components/SEO";
import NotFound from "./NotFound";
import { pillars } from "../constants/services";
import { getServiceDetail } from "../constants/serviceDetails";

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = getServiceDetail(slug);

  if (!service) return <NotFound />;

  // Icon and sibling services come from the main services list
  const pillar = pillars.find((p) => p.services.some((s) => s.slug === slug));
  const icon = pillar?.services.find((s) => s.slug === slug)?.icon;
  const related = (pillar?.services || []).filter((s) => s.slug !== slug);

  return (
    <>
      <SEO
        title={service.seoTitle}
        description={service.seoDescription}
        canonicalUrl={`/services/${service.slug}`}
      />

      <div className="container mx-auto px-4 pt-32 pb-20">
        <Link
          to="/services"
          className="text-sm text-muted hover:text-gold transition-colors flex items-center gap-2 mb-8"
        >
          ← Back to Services
        </Link>

        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Main content */}
          <div className="w-full lg:w-8/12">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-50 text-gold mb-4 inline-block">
              {service.pillar}
            </span>

            <div className="flex items-center gap-4 mb-4">
              {icon && (
                <div className="w-14 h-14 shrink-0 rounded-full bg-amber-50 flex items-center justify-center">
                  <FontAwesomeIcon icon={icon} className="text-gold text-xl" />
                </div>
              )}
              <h1 className="text-3xl sm:text-4xl font-bold text-heading m-0">
                {service.title}
              </h1>
            </div>

            <h2 className="text-xl font-semibold text-heading mb-4">{service.headline}</h2>
            <p className="text-muted leading-relaxed mb-10">{service.intro}</p>

            <div className="mb-10">
              <h3 className="text-lg font-bold text-heading mb-4 border-l-4 border-gold pl-4">
                What's Included
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 list-none p-0 m-0">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-muted">
                    <FontAwesomeIcon icon={faCheck} className="text-gold mt-1 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-10">
              <h3 className="text-lg font-bold text-heading mb-4 border-l-4 border-gold pl-4">
                Why It Matters
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.benefits.map(({ title, desc }) => (
                  <div key={title} className="bg-bg-light rounded-xl p-5">
                    <h4 className="text-base font-bold text-heading mb-2">{title}</h4>
                    <p className="text-sm text-muted leading-relaxed m-0">{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-10">
              <h3 className="text-lg font-bold text-heading mb-4 border-l-4 border-gold pl-4">
                Frequently Asked Questions
              </h3>
              <div className="flex flex-col gap-3">
                {service.faqs.map(({ q, a }) => (
                  <details key={q} className="bg-white rounded-xl shadow-card p-5 group">
                    <summary className="font-semibold text-heading cursor-pointer list-none flex justify-between items-center gap-4">
                      {q}
                      <span className="text-gold text-xl transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="text-muted leading-relaxed mt-3 mb-0">{a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-full lg:w-4/12 lg:sticky lg:top-28">
            <div className="bg-navy rounded-xl p-5 mb-4">
              <h4 className="font-bold text-white mb-2">Interested in {service.title}?</h4>
              <p className="text-slate text-sm mb-4">
                Tell us what you need and we'll get back to you with a free consultation.
              </p>
              <Link to="/contact-us" className="btn-theme w-full text-center py-3 block">
                Let's Talk
              </Link>
            </div>

            {related.length > 0 && (
              <div className="bg-bg-light rounded-xl p-5">
                <h4 className="text-sm font-bold text-heading mb-3">
                  More in {service.pillar}
                </h4>
                <div className="flex flex-col gap-2">
                  {related.map((s) => (
                    <Link
                      key={s.slug}
                      to={`/services/${s.slug}`}
                      className="flex items-center gap-3 bg-white rounded-lg px-4 py-3 text-sm font-semibold text-heading hover:text-gold transition-colors"
                    >
                      <FontAwesomeIcon icon={s.icon} className="text-gold" />
                      {s.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ServiceDetail;
