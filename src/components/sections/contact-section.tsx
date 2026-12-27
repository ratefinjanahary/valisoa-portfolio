"use client";

import { useState } from "react";
import SectionWrapper from "../layout/section-wrapper";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { LuMail, LuSend, LuCircleCheck, LuCircleAlert } from "react-icons/lu";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function ContactSection() {
  const t = useTranslations("contact");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    try {
      const response = await fetch("https://formsubmit.co/ajax/tefyniaina11@gmail.com", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        setSubmitStatus("success");
        form.reset();
        
        // Reset status after 5 seconds
        setTimeout(() => setSubmitStatus("idle"), 5000);
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("FormSubmit Error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SectionWrapper id="contact">
      <div className="max-w-4xl mx-auto rounded-2xl border p-10 md:p-16 relative overflow-hidden bg-card/40 backdrop-blur-md">

        <div className="relative z-10 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl font-bold mb-6">
              {t.rich("heading", {
                accent: (chunks) => <span className="text-primary">{chunks}</span>,
              })}
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              {t("description")}
            </p>

            <div className="space-y-6">
              <a href="mailto:tefyniaina11@gmail.com" className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group">
                <div className="w-10 h-10 text-primary rounded-full bg-primary/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <LuMail size={18} aria-hidden="true" />
                </div>
                tefyniaina11@gmail.com
              </a>
              <div className="flex gap-4 pt-4">
                <a
                  href="https://github.com/ratefinjanahary"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "icon" }),
                    "size-10 rounded-full border-border hover:border-primary hover:text-primary"
                  )}
                >
                  <FaGithub size={18} aria-hidden="true" />
                </a>
                <a
                  href="https://www.linkedin.com/in/TON-PROFIL" // à compléter
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "icon" }),
                    "size-10 rounded-full border-border hover:border-primary hover:text-primary"
                  )}
                >
                  <FaLinkedin size={18} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* FormSubmit specific hidden fields */}
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />
            
            <div>
              <Input type="text" name="name" required placeholder={t("name")} className="h-11 bg-muted/40" disabled={isSubmitting} />
            </div>
            <div>
              <Input type="email" name="email" required placeholder={t("email")} className="h-11 bg-muted/40" disabled={isSubmitting} />
            </div>
            <div>
              <Textarea name="message" required placeholder={t("message")} className="min-h-32 bg-muted/40" disabled={isSubmitting} />
            </div>
            
            <Button type="submit" className="w-full h-11 rounded-lg" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  {t("sending")}
                </>
              ) : (
                <>
                  {t("submit")}
                  <LuSend size={16} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" aria-hidden="true" />
                </>
              )}
            </Button>

            {submitStatus === "success" && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Alert variant="success" className="rounded-lg p-3">
                  <LuCircleCheck size={18} aria-hidden="true" />
                  <AlertDescription className="text-current">{t("success")}</AlertDescription>
                </Alert>
              </motion.div>
            )}

            {submitStatus === "error" && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Alert variant="destructive" className="rounded-lg p-3">
                  <LuCircleAlert size={18} aria-hidden="true" />
                  <AlertDescription className="text-current">{t("error")}</AlertDescription>
                </Alert>
              </motion.div>
            )}
          </form>
        </div>
      </div>
    </SectionWrapper>
  );
}
