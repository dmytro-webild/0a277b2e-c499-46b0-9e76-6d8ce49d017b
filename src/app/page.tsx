"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TeamCardOne from '@/components/sections/team/TeamCardOne';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="mediumSmall"
        sizing="largeSmallSizeMediumTitles"
        background="aurora"
        cardStyle="gradient-radial"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Ana Sayfa",
          id: "hero",
        },
        {
          name: "Program",
          id: "program",
        },
        {
          name: "Eğitmenler",
          id: "team",
        },
        {
          name: "İletişim",
          id: "contact",
        },
      ]}
      brandName="Yogisa Yoga"
      button={{
        text: "WhatsApp'tan Yaz",
        href: "https://wa.me/905338258888",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardTestimonial
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      title="Kendini Yeniden Keşfet"
      description="Lefkoşa’da beden, zihin ve ruh dengesini bir araya getiren Yoga Alliance onaylı yaşam merkezimize hoş geldiniz."
      testimonials={[
        {
          name: "Ayşe Yılmaz",
          handle: "@ayseyilmaz",
          testimonial: "Yogisa, huzur dolu atmosferiyle hayatımı değiştirdi. Harika eğitmenler!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-sitting-floor-yellow-scene_23-2148184966.jpg?_wi=1",
          imageAlt: "yoga meditation peaceful studio",
        },
        {
          name: "Mehmet Can",
          handle: "@mehmetcan",
          testimonial: "Ashtanga dersleri çok öğretici ve derinlikli. Herkese tavsiye ederim.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-woman-practicing-selfcare_23-2150229555.jpg?_wi=1",
          imageAlt: "yoga meditation peaceful studio",
        },
        {
          name: "Zeynep Demir",
          handle: "@zeynepd",
          testimonial: "Hamak yoga deneyimi çok keyifliydi, kesinlikle denemelisiniz.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/fit-man-practicing-yoga_23-2151745612.jpg?_wi=1",
          imageAlt: "yoga meditation peaceful studio",
        },
        {
          name: "Fatma Şen",
          handle: "@fatmasen",
          testimonial: "Stüdyo tasarımı çok huzurlu, pratiğe odaklanmak çok kolay.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/lovely-couple-posing-her-home_273609-20713.jpg?_wi=1",
          imageAlt: "yoga meditation peaceful studio",
        },
        {
          name: "Selim Er",
          handle: "@selimer",
          testimonial: "Nefes çalışmalarında çok şey öğrendim, eğitmenler profesyonel.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-young-woman-sitting-yoga-studio_171337-13872.jpg?_wi=1",
          imageAlt: "yoga meditation peaceful studio",
        },
      ]}
      buttons={[
        {
          text: "Bize Ulaşın",
          href: "https://wa.me/905338258888",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/woman-sitting-floor-yellow-scene_23-2148184966.jpg?_wi=2"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/adult-woman-practices-anti-gravity-yoga_158595-4513.jpg",
          alt: "Yoga eğitmeni portresi",
        },
        {
          src: "http://img.b2bpic.net/free-photo/front-view-woman-holding-yoga-mat-while-doing-pose_23-2148785148.jpg",
          alt: "Yoga matı tutan eğitmen",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-fitness-woman-holding-hands-pray-gesture_171337-9348.jpg",
          alt: "Dua jesti yapan eğitmen",
        },
        {
          src: "http://img.b2bpic.net/free-photo/attractive-stylish-young-woman-with-tattoo-practicing-morning-yoga-home-sitting-floor-bedroom-doing-ardha-matsyendrasana_343059-940.jpg",
          alt: "Evde pratik yapan yogi",
        },
        {
          src: "http://img.b2bpic.net/free-photo/front-view-sign-language-concept_23-2148572490.jpg",
          alt: "İletişim konsepti",
        },
      ]}
      avatarText="100+ mutlu öğrenci"
      marqueeItems={[
        {
          type: "text",
          text: "Huzur",
        },
        {
          type: "text",
          text: "Esneklik",
        },
        {
          type: "text",
          text: "Bütünlük",
        },
        {
          type: "text",
          text: "Odaklanma",
        },
        {
          type: "text",
          text: "Denge",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="Yogisa Yoga ve Yaşam Merkezi"
      buttons={[
        {
          text: "WhatsApp İletişim",
          href: "https://wa.me/905338258888",
        },
      ]}
    />
  </div>

  <div id="program" data-section="program">
      <FeatureCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      negativeCard={{
        items: [
          "Perşembe: Vinyasa",
          "Cuma: Nefes ve Yoga",
          "Cumartesi: Weekend Flow",
        ],
      }}
      positiveCard={{
        items: [
          "Pazartesi: Hamak Yoga, Vinyasa",
          "Salı: Vinyasa",
          "Çarşamba: Ashtanga",
        ],
      }}
      title="Haftalık Program"
      description="Pratiğini kendin seç, kendine alan aç."
    />
  </div>

  <div id="services" data-section="services">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Vinyasa Yoga",
          price: "Grup",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-woman-practicing-selfcare_23-2150229555.jpg?_wi=2",
        },
        {
          id: "2",
          name: "Ashtanga",
          price: "Grup",
          imageSrc: "http://img.b2bpic.net/free-photo/wellness-practices-self-care-world-health-day_23-2151256769.jpg",
        },
        {
          id: "3",
          name: "Hamak Yoga",
          price: "Grup",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-cozy-home-interior-details-living-room_169016-3537.jpg",
        },
        {
          id: "4",
          name: "Çocuk Yogası",
          price: "Grup",
          imageSrc: "http://img.b2bpic.net/free-photo/young-asia-lady-sportswear-doing-yoga-exercise-working-out-living-room-home-night_7861-3088.jpg",
        },
        {
          id: "5",
          name: "Hamile Yogası",
          price: "Grup",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-cup-tea-decor-items-light-wooden-table-top-view_169016-3980.jpg",
        },
        {
          id: "6",
          name: "Restorative",
          price: "Grup",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-woman-holding-yoga-mat_23-2149101616.jpg",
        },
      ]}
      title="Ders Türlerimiz"
      description="Her seviyeye uygun geniş yoga disiplinleri yelpazesi."
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      members={[
        {
          id: "1",
          name: "Sadiye Ağdıran",
          role: "Baş Eğitmen",
          imageSrc: "http://img.b2bpic.net/free-photo/fit-man-practicing-yoga_23-2151745612.jpg?_wi=2",
        },
        {
          id: "2",
          name: "Yağmur Çetinkaya",
          role: "Yoga Eğitmeni",
          imageSrc: "http://img.b2bpic.net/free-photo/lovely-couple-posing-her-home_273609-20713.jpg?_wi=2",
        },
        {
          id: "3",
          name: "Gülsefa Dede",
          role: "Yoga Eğitmeni",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-young-woman-sitting-yoga-studio_171337-13872.jpg?_wi=2",
        },
        {
          id: "4",
          name: "İlayda Songur",
          role: "Yoga Eğitmeni",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-pink-top-standing-with-coach_1157-32124.jpg",
        },
      ]}
      title="Eğitmen Kadromuz"
      description="Alanında uzman, deneyimli yoga eğitmenlerimizle pratiğinizi derinleştirin."
    />
  </div>

  <div id="training" data-section="training">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Eğitimler ve Programlar"
      tag="Uluslararası Standartlar"
      metrics={[
        {
          id: "1",
          value: "Yoga Alliance",
          description: "Uluslararası Onaylı Eğitmenlik Programları",
        },
        {
          id: "2",
          value: "Birebir",
          description: "Özel Ders Seçenekleri",
        },
        {
          id: "3",
          value: "Atölyeler",
          description: "Workshop ve Etkinlikler",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "Yoga pratiğine yeni başlıyorum, uygun muyum?",
          content: "Evet, tüm derslerimiz her seviyeye uygundur.",
        },
        {
          id: "2",
          title: "Birebir özel ders veriyor musunuz?",
          content: "Evet, eğitmen kadromuzla birebir özel seanslar yapıyoruz.",
        },
        {
          id: "3",
          title: "İletişim için telefon numarası nedir?",
          content: "Bize 0533 825 88 88 numarasından ulaşabilirsiniz.",
        },
      ]}
      sideTitle="Sıkça Sorulan Sorular"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      text="Bize ulaşmak için tıklayın: 0533 825 88 88"
      buttons={[
        {
          text: "WhatsApp ile Kayıt Ol",
          href: "https://wa.me/905338258888",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Yogisa Yoga"
      columns={[
        {
          title: "Bağlantılar",
          items: [
            {
              label: "Ana Sayfa",
              href: "#hero",
            },
            {
              label: "İletişim",
              href: "#contact",
            },
          ],
        },
        {
          title: "Sosyal Medya",
          items: [
            {
              label: "Instagram",
              href: "https://instagram.com/yogisa_yoga_ve_yasam_merkezi",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Yogisa Yoga ve Yaşam Merkezi. Tüm hakları saklıdır."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
