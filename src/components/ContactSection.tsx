import { Phone, MapPin, Mail, Clock } from "lucide-react";

const ContactSection = () => {
  return (
    <section className="py-16 md:py-20" id="contact">
      <div className="container mx-auto px-4">
        <h2 className="mb-3 text-center text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Contact Us
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
          Get in touch with us for your construction and real estate needs
        </p>

        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {/* Contact Info */}
          <div className="space-y-4">
            {[
              { icon: Phone, label: "Phone", value: "+91 81221 01282 \n+91 94431 01282" , href: "tel:+918122101282 " 
                
              },
              { icon: Mail, label: "Email", value: "dmvconstruction.dp@gmail.com ", href: "mailto:dmvconstruction.dp@gmail.com" },
              { icon: MapPin, label: "Address", value: "19/17,1st floor, Annamalai Gondar St, near Municipality Road\n Dharmapuri \nTamil Nadu 636701\nIndia" },
              { icon: Clock, label: "Working Hours", value: "Mon – Sat: 9:00 AM – 6:00 PM" },
            ].map((item) => {
              const Icon = item.icon;
              const Wrapper = item.href ? "a" : "div";
              return (
                <Wrapper
                  key={item.label}
                  {...(item.href ? { href: item.href } : {})}
                  className="premium-card flex items-start gap-4 rounded-2xl p-5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="mb-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">{item.label}</h4>
                    <p className="text-sm font-semibold text-foreground whitespace-pre-line">{item.value}</p>
                  </div>
                </Wrapper>
              );
            })}
          </div>

          {/* Map Embed */}
         <div className="premium-card overflow-hidden rounded-2xl">
  <iframe
    title="DMV Construction Location"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5593.472336548196!2d78.16171480796807!3d12.130598659985791!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bac17d03eb418e7%3A0x373b38618d0088d2!2sDMV%20CONSTRUCTION!5e0!3m2!1sen!2sin!4v1771391788768!5m2!1sen!2sin"
    className="w-full min-h-[500px] border-0"
    loading="lazy"
    allowFullScreen
    referrerPolicy="no-referrer-when-downgrade"
  />
</div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;
