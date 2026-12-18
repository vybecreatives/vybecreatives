import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, Check, LoaderCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { enquirySchema, type EnquiryInput } from "@/lib/enquiry-schema";
import { submitEnquiry } from "@/lib/enquiries.functions";
import { services } from "@/lib/content";
import { cn } from "@/lib/utils";

const inputClass = "mt-2 w-full rounded-none border-0 border-b border-cream/20 bg-transparent px-0 py-3 text-base text-cream outline-hidden transition-colors placeholder:text-cream/25 focus:border-brand-orange focus:ring-0";

export function EnquiryForm({ initialService = "" }: { initialService?: string }) {
  const saveEnquiry = useServerFn(submitEnquiry);
  const [complete, setComplete] = useState(false);
  const [formError, setFormError] = useState("");
  const { register, handleSubmit, reset, formState: { errors } } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { fullName: "", email: "", phone: "", company: "", service: initialService, budget: "", timeline: "", projectDetails: "", trap: "" },
  });
  const mutation = useMutation({
    mutationFn: saveEnquiry,
    onSuccess: (result) => {
      if (result.ok) {
        reset();
        setFormError("");
        setComplete(true);
      } else {
        setFormError(result.message);
      }
    },
    onError: () => setFormError("We couldn’t send your enquiry. Please try again or email teamvybecreatives@gmail.com."),
  });

  const onSubmit = handleSubmit((values) => {
    if (mutation.isPending) return;
    setFormError("");
    mutation.mutate({ data: values });
  });

  return (
    <AnimatePresence mode="wait" initial={false}>
      {complete ? (
        <motion.div key="success" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="status" className="flex min-h-[32rem] flex-col items-start justify-center border-y border-cream/15 py-16">
          <span className="flex size-14 items-center justify-center rounded-full bg-brand-orange text-ink"><Check className="size-6" /></span>
          <h2 className="mt-8 font-display text-4xl font-semibold tracking-[-0.05em] text-cream sm:text-5xl">Your idea is<br />in motion.</h2>
          <p className="mt-5 max-w-md text-base leading-7 text-cream/60">Your enquiry is safely with us. Thank you for sharing your vision with Vybe Creatives.</p>
          <button type="button" onClick={() => setComplete(false)} className="mt-8 border-b border-brand-orange pb-1 text-xs font-bold tracking-[0.12em] text-cream uppercase">Send another enquiry</button>
        </motion.div>
      ) : (
        <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={onSubmit} noValidate className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
          <Field label="Full name" error={errors.fullName?.message} id="fullName">
            <input id="fullName" autoComplete="name" placeholder="Your name" aria-invalid={Boolean(errors.fullName)} className={inputClass} {...register("fullName")} />
          </Field>
          <Field label="Email address" error={errors.email?.message} id="email">
            <input id="email" type="email" autoComplete="email" placeholder="you@company.com" aria-invalid={Boolean(errors.email)} className={inputClass} {...register("email")} />
          </Field>
          <Field label="Phone / WhatsApp (optional)" error={errors.phone?.message} id="phone">
            <input id="phone" type="tel" autoComplete="tel" placeholder="Your contact number" className={inputClass} {...register("phone")} />
          </Field>
          <Field label="Company / Brand (optional)" error={errors.company?.message} id="company">
            <input id="company" autoComplete="organization" placeholder="Your brand name" className={inputClass} {...register("company")} />
          </Field>
          <Field label="What service do you need?" error={errors.service?.message} id="service" full>
            <select id="service" aria-invalid={Boolean(errors.service)} className={cn(inputClass, "max-w-full cursor-pointer truncate bg-background pr-6")} {...register("service")}>
              <option value="">Choose a service</option>
              {services.map((service) => <option key={service.id} value={service.title}>{service.title}</option>)}
              <option value="Multiple Services">Multiple Services</option>
              <option value="Not Sure Yet">Not Sure Yet — help me choose</option>
            </select>
          </Field>
          <Field label="Budget (optional)" error={errors.budget?.message} id="budget">
            <input id="budget" placeholder="Share a range, if you have one" className={inputClass} {...register("budget")} />
          </Field>
          <Field label="Timeline (optional)" error={errors.timeline?.message} id="timeline">
            <input id="timeline" placeholder="When would you like to launch?" className={inputClass} {...register("timeline")} />
          </Field>
          <Field label="Tell us about your project" error={errors.projectDetails?.message} id="projectDetails" full>
            <textarea id="projectDetails" rows={5} placeholder="What are you building, changing, or imagining?" aria-invalid={Boolean(errors.projectDetails)} className={cn(inputClass, "resize-y")} {...register("projectDetails")} />
          </Field>
          <div className="absolute -left-[10000px] top-auto size-px overflow-hidden" aria-hidden="true">
            <label htmlFor="website">Leave this field empty</label>
            <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("trap")} />
          </div>
          {formError ? <p role="alert" className="sm:col-span-2 border border-destructive/40 bg-destructive/10 p-4 text-sm leading-6 text-cream">{formError}</p> : null}
          <div className="flex flex-col gap-5 border-t border-cream/15 pt-7 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xs text-xs leading-5 text-cream/40">Your details are used only to respond to your project enquiry.</p>
            <motion.button whileHover={{ y: -2 }} type="submit" disabled={mutation.isPending} className="inline-flex min-h-13 items-center justify-center gap-4 self-start rounded-full bg-brand-orange px-7 text-xs font-bold tracking-[0.12em] text-ink uppercase transition-colors hover:bg-brand-gold disabled:cursor-wait disabled:opacity-65">
              {mutation.isPending ? <><LoaderCircle className="size-4 animate-spin" /> Sending enquiry</> : <>Send project enquiry <ArrowUpRight className="size-4" /></>}
            </motion.button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

function Field({ label, error, id, full = false, children }: { label: string; error?: string | undefined; id: string; full?: boolean; children: React.ReactNode }) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="text-[10px] font-semibold tracking-[0.12em] text-cream/55 uppercase">{label}</label>
      {children}
      {error ? <p className="mt-2 text-xs text-brand-gold" role="alert">{error}</p> : null}
    </div>
  );
}
