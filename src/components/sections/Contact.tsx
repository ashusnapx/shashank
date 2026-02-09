"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, Send } from "lucide-react";
import Image from "next/image";
import { contactContent } from "@/data/content";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 3000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  const socialLinks = [
    {
      name: "LinkedIn",
      icon: Linkedin,
      href: contactContent.social.linkedin,
    },
    {
      name: "GitHub",
      icon: Github,
      href: contactContent.social.github,
    },
  ];

  return (
    <section id='contact' className='py-24 relative tech-grid'>
      <div className='container max-w-6xl mx-auto px-4 md:px-6'>
        {/* Section Header */}
        <div className='mb-12 md:mb-16'>
          <div className='flex items-center gap-3 mb-4'>
            <div className='w-12 h-px bg-[#00ff9f]' />
            <span className='label-tech text-[#00ff9f] text-[10px] md:text-xs'>
              Uplink // Contact_Console
            </span>
          </div>
          <h2 className='text-3xl md:text-6xl font-black text-white tracking-tighter uppercase'>
            ESTABLISH CONNECTION
          </h2>
        </div>

        <div className='grid lg:grid-cols-2 gap-8'>
          {/* Transmission Form */}
          <motion.div
            className='bg-[#0d1117] border border-white/10 p-6 md:p-8 border-notched relative group'
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className='absolute top-4 right-4 opacity-20 pointer-events-none'>
              <span className='label-tech text-[7px] md:text-[8px]'>
                TX_STATUS: {status.toUpperCase()}
              </span>
            </div>

            <form onSubmit={handleSubmit} className='space-y-4 md:space-y-6'>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6'>
                <div>
                  <label
                    htmlFor='name'
                    className='label-tech text-[7px] md:text-[8px] text-[#8b949e] mb-2 block'
                  >
                    SENDER_ID
                  </label>
                  <input
                    type='text'
                    id='name'
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                    className='w-full px-4 py-2.5 md:py-3 bg-white/5 border border-white/10 text-white font-mono text-xs md:text-sm focus:outline-none focus:border-[#00ff9f]/50 transition-all placeholder:opacity-20 uppercase'
                    placeholder='IDENTIFY...'
                  />
                </div>
                <div>
                  <label
                    htmlFor='email'
                    className='label-tech text-[7px] md:text-[8px] text-[#8b949e] mb-2 block'
                  >
                    RETURN_CHANNEL
                  </label>
                  <input
                    type='email'
                    id='email'
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                    className='w-full px-4 py-2.5 md:py-3 bg-white/5 border border-white/10 text-white font-mono text-xs md:text-sm focus:outline-none focus:border-[#00ff9f]/50 transition-all placeholder:opacity-20 uppercase'
                    placeholder='EMAIL_ADDR...'
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor='message'
                  className='label-tech text-[7px] md:text-[8px] text-[#8b949e] mb-2 block'
                >
                  TRANSMISSION_PAYLOAD
                </label>
                <textarea
                  id='message'
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  required
                  rows={5}
                  className='w-full px-4 py-2.5 md:py-3 bg-white/5 border border-white/10 text-white font-mono text-xs md:text-sm focus:outline-none focus:border-[#00ff9f]/50 transition-all placeholder:opacity-20 uppercase resize-none'
                  placeholder='ENTER_DATA...'
                />
              </div>

              <motion.button
                type='submit'
                disabled={status === "sending"}
                className={`
                  w-full py-4 px-6 font-mono text-xs md:text-sm tracking-[0.3em] uppercase transition-all flex items-center justify-center gap-3
                  ${status === "sending" ? "bg-white/5 text-white/40 cursor-wait" : "bg-[#00ff9f] text-[#0a0e14] hover:bg-[#00ff9f]/90"}
                `}
                whileTap={{ scale: 0.98 }}
              >
                {status === "sending" ?
                  <>SYSTEM_UPLOADING...</>
                : <>
                    INITIATE_TX <Send className='w-4 h-4' />
                  </>
                }
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Details & Metadata */}
          <div className='flex flex-col gap-6 md:gap-8'>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6'>
              {[
                {
                  label: "DIRECT_UPLINK",
                  value: contactContent.email,
                  icon: Mail,
                  color: "#00ff9f",
                },
                {
                  label: "VOICE_FREQ",
                  value: contactContent.phone,
                  icon: Phone,
                  color: "#58a6ff",
                },
                {
                  label: "GEO_LOC",
                  value: contactContent.location,
                  icon: MapPin,
                  color: "#ffb86c",
                },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  className='bg-[#0d1117] border border-white/10 p-5 md:p-6 border-notched flex items-center gap-4 md:gap-6 group hover:border-white/20 transition-colors'
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className='w-10 h-10 md:w-12 md:h-12 bg-white/5 border border-white/10 flex items-center justify-center border-notched group-hover:bg-white/10 transition-colors shrink-0'>
                    <item.icon
                      className='w-4 h-4 md:w-5 md:h-5'
                      style={{ color: item.color }}
                    />
                  </div>
                  <div>
                    <p className='label-tech text-[7px] md:text-[8px] text-[#8b949e] mb-1 uppercase tracking-tighter'>
                      {item.label}
                    </p>
                    <p className='font-mono text-xs md:text-sm text-white truncate max-w-[180px] sm:max-w-none'>
                      {item.value}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Matrix & AI Portrait */}
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
              <div className='bg-[#0d1117] border border-white/10 p-6 border-notched flex flex-col justify-center'>
                <p className='label-tech text-[8px] text-[#8b949e] mb-4 uppercase'>
                  External_Nodes
                </p>
                <div className='flex gap-4'>
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center border-notched hover:bg-[#00ff9f]/10 hover:border-[#00ff9f]/40 transition-all hover:text-[#00ff9f]'
                      whileHover={{ y: -4 }}
                    >
                      <social.icon className='w-5 h-5' />
                    </motion.a>
                  ))}
                </div>
              </div>

              <div className='relative h-32 md:h-full border border-white/10 border-notched overflow-hidden grayscale group hover:grayscale-0 transition-all duration-700'>
                <Image
                  src='/images/ai_gen/contact_premium.png'
                  alt='Contact Visual'
                  fill
                  className='object-cover'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-[#0d1117] to-transparent opacity-40' />
                <div className='absolute bottom-2 right-2 label-tech text-[6px] opacity-40 uppercase tracking-widest'>
                  Visual_ID_Verified
                </div>
              </div>
            </div>

            {/* System Status Readout */}
            <div className='p-6 bg-black/40 border border-white/5 border-notched relative overflow-hidden'>
              <div className='absolute inset-0 tech-grid opacity-5' />
              <div className='relative z-10 font-mono text-[9px] md:text-[10px] space-y-2'>
                <div className='flex justify-between items-center text-[#8b949e]'>
                  <span className='uppercase'>STATUS:</span>
                  <span className='text-[#00ff9f] uppercase'>
                    READY_FOR_ENGAGEMENT
                  </span>
                </div>
                <div className='flex justify-between items-center text-[#8b949e]'>
                  <span className='uppercase'>LATENCY:</span>
                  <span className='uppercase'>{"<"} 24_HOURS</span>
                </div>
                <div className='flex justify-between items-center text-[#8b949e]'>
                  <span className='uppercase'>ZONE:</span>
                  <span className='uppercase'>UTC+5:30</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
