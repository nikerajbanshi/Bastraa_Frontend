import ContactSection from "@/components/home/ContactSection";

const ContactPage = () => {
  return (
    <>
      <ContactSection />

      <section className="pb-24">
        <div className="container mx-auto px-4">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4692.346929881303!2d87.2730891988135!3d26.424118458833775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ef75b2b88faaf9%3A0x3ceaba73efa422d0!2sAspire%20College%20Biratnagar!5e0!3m2!1sen!2snp!4v1771573344088!5m2!1sen!2snp"
            height="450"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full rounded-xl"
          ></iframe>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
