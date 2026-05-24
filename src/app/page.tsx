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
          name: "Ana Sayfa",          id: "hero"},
        {
          name: "Program",          id: "program"},
        {
          name: "Eğitmenler",          id: "team"},
        {
          name: "İletişim",          id: "contact"},
      ]}
      brandName="Yogisa Yoga"
      button={{
        text: "WhatsApp'tan Yaz",        href: "https://wa.me/905338258888"}}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardTestimonial
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient"}}
      title="Kendini Yeniden Keşfet"
      description="Lefkoşa’da beden, zihin ve ruh dengesini bir araya getiren Yoga Alliance onaylı yaşam merkezimize hoş geldiniz."
      testimonials={[
        {
          name: "Ayşe Yılmaz",          handle: "@ayseyilmaz",          testimonial: "Yogisa, huzur dolu atmosferiyle hayatımı değiştirdi. Harika eğitmenler!",          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EAsFGh7XtAiMEmS3cbieopg15U/uploaded-1779632950269-7hu5gyit.jpg?_wi=1",          imageAlt: "yoga meditation peaceful studio"},
        {
          name: "Mehmet Can",          handle: "@mehmetcan",          testimonial: "Ashtanga dersleri çok öğretici ve derinlikli. Herkese tavsiye ederim.",          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EAsFGh7XtAiMEmS3cbieopg15U/uploaded-1779632950269-ezdh5x41.jpg?_wi=1",          imageAlt: "yoga meditation peaceful studio"},
        {
          name: "Zeynep Demir",          handle: "@zeynepd",          testimonial: "Hamak yoga deneyimi çok keyifliydi, kesinlikle denemelisiniz.",          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EAsFGh7XtAiMEmS3cbieopg15U/uploaded-1779632950269-lsggtfst.jpg?_wi=1",          imageAlt: "yoga meditation peaceful studio"},
      ]}
      buttons={[
        {
          text: "Bize Ulaşın",          href: "https://wa.me/905338258888"},
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EAsFGh7XtAiMEmS3cbieopg15U/uploaded-1779632950269-7hu5gyit.jpg?_wi=2"
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="Yogisa Yoga ve Yaşam Merkezi"
      buttons={[
        {
          text: "WhatsApp İletişim",          href: "https://wa.me/905338258888"},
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
          "Perşembe: Vinyasa",          "Cuma: Nefes ve Yoga",          "Cumartesi: Weekend Flow"],
      }}
      positiveCard={{
        items: [
          "Pazartesi: Hamak Yoga, Vinyasa",          "Salı: Vinyasa",          "Çarşamba: Ashtanga"],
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
          id: "1",          name: "Vinyasa Yoga",          price: "Grup",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EAsFGh7XtAiMEmS3cbieopg15U/uploaded-1779632950269-ezdh5x41.jpg?_wi=2"},
        {
          id: "2",          name: "Ashtanga",          price: "Grup",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EAsFGh7XtAiMEmS3cbieopg15U/uploaded-1779632950269-lsggtfst.jpg?_wi=2"},
        {
          id: "3",          name: "Hamak Yoga",          price: "Grup",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EAsFGh7XtAiMEmS3cbieopg15U/uploaded-1779632950269-7hu5gyit.jpg?_wi=3"},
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
          id: "1",          name: "Sadiye Ağdıran",          role: "Baş Eğitmen",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EAsFGh7XtAiMEmS3cbieopg15U/uploaded-1779632950269-7hu5gyit.jpg?_wi=4"},
        {
          id: "2",          name: "Yağmur Çetinkaya",          role: "Yoga Eğitmeni",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EAsFGh7XtAiMEmS3cbieopg15U/uploaded-1779632950269-ezdh5x41.jpg?_wi=3"},
        {
          id: "3",          name: "Gülsefa Dede",          role: "Yoga Eğitmeni",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EAsFGh7XtAiMEmS3cbieopg15U/uploaded-1779632950269-lsggtfst.jpg?_wi=3"},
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
          id: "1",          value: "Yoga Alliance",          description: "Uluslararası Onaylı Eğitmenlik Programları"},
        {
          id: "2",          value: "Birebir",          description: "Özel Ders Seçenekleri"},
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",          title: "Yoga pratiğine yeni başlıyorum, uygun muyum?",          content: "Evet, tüm derslerimiz her seviyeye uygundur."},
        {
          id: "2",          title: "Birebir özel ders veriyor musunuz?",          content: "Evet, eğitmen kadromuzla birebir özel seanslar yapıyoruz."},
      ]}
      sideTitle="Sıkça Sorulan Sorular"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars"}}
      text="Bize ulaşmak için tıklayın: 0533 825 88 88"
      buttons={[
        {
          text: "WhatsApp ile Kayıt Ol",          href: "https://wa.me/905338258888"},
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Yogisa Yoga"
      columns={[
        {
          title: "Bağlantılar",          items: [
            {
              label: "Ana Sayfa",              href: "#hero"},
            {
              label: "İletişim",              href: "#contact"},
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
