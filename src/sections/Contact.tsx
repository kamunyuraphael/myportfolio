import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Icon from '../components/Icon';
import { EMAIL, SOCIALS, WHATSAPP, button, mono, primary, secondary, wrap } from '../components/ui';
import { contactSchema } from '../types/form';
import type { ContactFormData } from '../types/form';

const field = 'mt-1.5 w-full rounded-lg border border-line bg-paper px-3 py-3 font-normal text-ink placeholder:text-muted/60 focus:border-accent aria-invalid:border-[#ffb4c4]';

const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;

type SubmitStatus = 'idle' | 'success' | 'error' | 'not-configured';

const Contact = () => {
    const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactFormData>({
        resolver: zodResolver(contactSchema),
    });
    const [status, setStatus] = useState<SubmitStatus>('idle');

    useEffect(() => {
        if (status === 'idle') return;
        const timer = setTimeout(() => setStatus('idle'), 6000);
        return () => clearTimeout(timer);
    }, [status]);

    const onSubmit = async (data: ContactFormData) => {
        // Bots fill hidden fields; humans never see this one. Drop silently.
        if (data.honeypot) {
            reset();
            setStatus('success');
            return;
        }

        if (!WEB3FORMS_ACCESS_KEY) {
            setStatus('not-configured');
            return;
        }

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({
                    access_key: WEB3FORMS_ACCESS_KEY,
                    name: data.name,
                    email: data.email,
                    subject: data.subject,
                    message: data.message,
                    from_name: 'Portfolio Contact Form',
                }),
            });

            const result = await response.json();

            if (response.ok && result.success) {
                setStatus('success');
                reset();
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    };

    const [copyState, setCopyState] = useState('');

    async function copyEmail() {
        try {
            await navigator.clipboard.writeText(EMAIL);
            setCopyState('Email copied.');
        } catch {
            setCopyState(EMAIL);
        }
    }

    return (
        <section id="contact" aria-labelledby="contact-heading" className={`${wrap} scroll-mt-28 pb-8 sm:scroll-mt-20`}>
            <div className="reveal grid gap-10 rounded-2xl border border-[#43355d] bg-[radial-gradient(ellipse_at_88%_0%,#352451,#171325_65%)] px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-2">
                <div>
                    <div className={`${mono} mb-3 text-accent`}>05 / Get in touch</div>
                    <h2 id="contact-heading" className="text-4xl leading-none font-bold tracking-[-.07em] sm:text-6xl">Let’s work together<span className="text-accent">.</span></h2>
                    <p className="mt-4 text-base text-muted">Hiring for a junior role or have a freelance project in mind? I’d like to hear from you.</p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <a href={`mailto:${EMAIL}`} className={`${button} ${primary}`}>Email me <Icon size={16} /></a>
                        <button type="button" onClick={copyEmail} className={`${button} ${secondary}`}>Copy email <Icon name="copy" size={16} /></button>
                        <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" className={`${button} ${secondary}`}>WhatsApp <Icon size={15} /></a>
                        <a href={SOCIALS.linkedin} target="_blank" rel="noreferrer" className={`${button} ${secondary}`}>LinkedIn <Icon size={15} /></a>
                    </div>
                    {copyState && <p role="status" className="mt-3 text-sm break-all">{copyState}</p>}
                </div>

                <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
                    {/* Honeypot: hidden from real visitors via CSS, but bots will fill it in. */}
                                <input
                                    type="text"
                                    {...register('honeypot')}
                                    tabIndex={-1}
                                    autoComplete="off"
                                    style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
                                    aria-hidden="true"
                                />
                    <label className="block text-sm font-semibold">
                        Your name
                        <input {...register('name')} aria-invalid={!!errors.name} placeholder="Enter your name" className={field} />
                        {errors.name && <span role="alert" className="mt-1 block font-normal text-[#ffb4c4]">{errors.name.message}</span>}
                    </label>
                    <label className="block text-sm font-semibold">
                        Your email
                        <input {...register('email')} aria-invalid={!!errors.email} placeholder="Enter your email" type="email" className={field} />
                        {errors.email && <span role="alert" className="mt-1 block font-normal text-[#ffb4c4]">{errors.email.message}</span>}
                    </label>
                    <label className="block text-sm font-semibold">
                        Subject
                        <input {...register('subject')} aria-invalid={!!errors.subject} placeholder="Message subject" className={field} />
                        {errors.subject && <span role="alert" className="mt-1 block font-normal text-[#ffb4c4]">{errors.subject.message}</span>}
                    </label>
                    <label className="block text-sm font-semibold">
                        Message
                        <textarea {...register('message')} aria-invalid={!!errors.message} placeholder="Write your message here" rows={5} className={field} />
                        {errors.message && <span role="alert" className="mt-1 block font-normal text-[#ffb4c4]">{errors.message.message}</span>}
                    </label>
                    <button type="submit" disabled={isSubmitting} className={`${button} ${primary} w-full disabled:opacity-60`}>
                        {isSubmitting ? 'Sending…' : 'Send message'}
                    </button>
                    <p role="status" className="text-sm">
                        {status === 'success' && 'Thanks for reaching out. Your message has been sent.'}
                        {status === 'error' && 'Something went wrong. Please try again, or email me directly.'}
                        {status === 'not-configured' && 'The form is unavailable right now. Please email me directly.'}
                    </p>
                </form>
            </div>
        </section>
    );
};

export default Contact;
