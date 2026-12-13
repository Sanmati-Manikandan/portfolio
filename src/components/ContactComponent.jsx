import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ExternalLink,
  ArrowUpRight,
  FileText,
  Eye,
  Download,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  List,
  ListOrdered,
  Quote,
  Code,
  Link2,
  RemoveFormatting,
  Copy,
  Check
} from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa6';
import SectionEmptySpaceOrigami from './OrigamiBackground';
import { trackEvent } from '../utils/analytics';

export default function ContactComponent() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [touched, setTouched] = useState({
    name: false,
    email: false,
    message: false
  });

  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [statusMessage, setStatusMessage] = useState('');
  const [activeFormats, setActiveFormats] = useState({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const editorRef = useRef(null);

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText('sanmati1097@gmail.com');
      trackEvent('copy_email');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  // Validation helpers
  const isEmailValid = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const errors = {
    name: !formData.name.trim() ? 'Please enter your full name.' : null,
    email: !formData.email.trim()
      ? 'Please enter your email address.'
      : !isEmailValid(formData.email)
      ? 'Please enter a valid email address.'
      : null,
    message: !formData.message.trim()
      ? 'Please enter your message.'
      : formData.message.trim().length < 10
      ? 'Message should be at least 10 characters.'
      : null
  };

  // Submit button dynamically enabled ONLY when every field is valid
  const isFormValid = !errors.name && !errors.email && !errors.message;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const syncEditorFormats = () => {
    try {
      setActiveFormats({
        bold: document.queryCommandState('bold'),
        italic: document.queryCommandState('italic'),
        underline: document.queryCommandState('underline'),
        strikeThrough: document.queryCommandState('strikeThrough'),
        insertUnorderedList: document.queryCommandState('insertUnorderedList'),
        insertOrderedList: document.queryCommandState('insertOrderedList'),
      });
    } catch {
      // Ignore if selection is outside editor
    }
  };

  const handleEditorInput = () => {
    if (!editorRef.current) return;
    const plainText = editorRef.current.innerText || '';
    setFormData((prev) => ({ ...prev, message: plainText }));
    syncEditorFormats();
  };

  const applyFormat = (command, value = null) => {
    if (!editorRef.current) return;
    editorRef.current.focus();

    if (command === 'createLink') {
      const url = window.prompt('Enter URL (e.g. https://example.com):');
      if (!url) return;
      const safeUrl = /^https?:\/\//i.test(url) ? url : `https://${url}`;
      document.execCommand('createLink', false, safeUrl);
    } else if (command === 'blockquote') {
      document.execCommand('formatBlock', false, 'blockquote');
    } else if (command === 'inlineCode') {
      const selection = window.getSelection();
      const selectedText = selection ? selection.toString() : '';
      if (selectedText) {
        document.execCommand(
          'insertHTML',
          false,
          `<code class="px-1.5 py-0.5 rounded bg-purple-100 dark:bg-slate-700 text-purple-900 dark:text-purple-200 font-mono text-xs">${selectedText}</code>`
        );
      }
    } else {
      document.execCommand(command, false, value);
    }

    handleEditorInput();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    setStatus('submitting');
    setStatusMessage('');

    try {
      const response = await fetch('https://formsubmit.co/ajax/sanmati1097@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          _subject: `Portfolio Inquiry from ${formData.name.trim()}`,
          _template: 'table',
          _captcha: 'false'
        })
      });

      const result = await response.json();
      if (!response.ok || result.success === 'false' || result.success === false) {
        throw new Error(result.message || 'Failed to send email.');
      }

      setStatus('success');
      trackEvent('contact_submit');
      setStatusMessage('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
      setTouched({ name: false, email: false, message: false });
      setActiveFormats({});
      if (editorRef.current) {
        editorRef.current.innerHTML = '';
      }
    } catch (err) {
      setStatus('error');
      setStatusMessage(
        'Unable to send the message automatically right now. Please email directly at sanmati1097@gmail.com.'
      );
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 relative">
      <SectionEmptySpaceOrigami variant={5} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-white/70 dark:bg-slate-900/70 border border-purple-200 dark:border-slate-800 px-4 py-1.5 rounded-full shadow-xs mb-3">
            <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-slate-700 dark:text-slate-300">
              Get in Touch
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            Wanna Connect?
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 max-w-2xl mx-auto">
            Whether you have a product in need of engineering leadership, a new opportunity, or a technical inquiry, my inbox is open.
          </p>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="w-16 h-1.5 bg-gradient-to-r from-[#DDD6FE] via-[#A7F3D0] to-[#BAE6FD] mx-auto mt-4 rounded-full origin-center"
          />
        </motion.div>

        {/* Two-Column Contact Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: 3 Interactive Social/Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4"
          >
            
            {/* Card 1: Email */}
            <motion.a
              whileHover={{ y: -4, x: 3 }}
              whileTap={{ scale: 0.99 }}
              href="mailto:sanmati1097@gmail.com"
              className="p-6 rounded-3xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-md border border-[#DDD6FE] dark:border-slate-800 shadow-soft hover:shadow-soft-lg transition-shadow duration-300 flex items-center justify-between group block card-shine"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-[#DDD6FE]/60 dark:bg-purple-950/60 flex items-center justify-center text-[#4c1d95] dark:text-[#DDD6FE] group-hover:scale-105 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                    Email
                  </span>
                  <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white block group-hover:text-[#7C3AED] dark:group-hover:text-[#DDD6FE] transition-colors break-all">
                    sanmati1097@gmail.com
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-2 shrink-0 ml-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-[#DDD6FE]/60 hover:bg-[#DDD6FE] dark:bg-purple-900/50 dark:hover:bg-purple-800/70 text-[#4c1d95] dark:text-[#DDD6FE] transition-colors"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-[#7C3AED] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
            </motion.a>

            {/* Card 2: LinkedIn */}
            <motion.a
              whileHover={{ y: -4, x: 3 }}
              whileTap={{ scale: 0.99 }}
              href="https://www.linkedin.com/in/sanmati-mohan-kumar/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-3xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-md border border-[#BAE6FD] dark:border-slate-800 shadow-soft hover:shadow-soft-lg transition-shadow duration-300 flex items-center justify-between group block card-shine"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-[#BAE6FD]/60 dark:bg-sky-950/60 flex items-center justify-center text-[#0284C7] dark:text-[#BAE6FD] group-hover:scale-105 transition-transform">
                  <FaLinkedin className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                    LinkedIn
                  </span>
                  <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white block group-hover:text-[#0284C7] dark:group-hover:text-[#BAE6FD] transition-colors">
                    sanmati-mohan-kumar
                  </span>
                </div>
              </div>
              <ExternalLink className="w-5 h-5 text-slate-400 group-hover:text-[#0284C7] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 ml-2" />
            </motion.a>

            {/* Card 3: GitHub */}
            <motion.a
              whileHover={{ y: -4, x: 3 }}
              whileTap={{ scale: 0.99 }}
              href="https://github.com/Sanmati-Manikandan"
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-3xl bg-white/90 dark:bg-slate-900/80 backdrop-blur-md border border-[#A7F3D0] dark:border-slate-800 shadow-soft hover:shadow-soft-lg transition-shadow duration-300 flex items-center justify-between group block card-shine"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-[#A7F3D0]/60 dark:bg-emerald-950/60 flex items-center justify-center text-[#065F46] dark:text-[#A7F3D0] group-hover:scale-105 transition-transform">
                  <FaGithub className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                    GitHub
                  </span>
                  <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white block group-hover:text-[#059669] dark:group-hover:text-[#A7F3D0] transition-colors">
                    Sanmati-Manikandan
                  </span>
                </div>
              </div>
              <ExternalLink className="w-5 h-5 text-slate-400 group-hover:text-[#059669] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 ml-2" />
            </motion.a>

            {/* Card 4: Resume (View & Download) */}
            <motion.div
              whileHover={{ y: -4, x: 3 }}
              className="relative overflow-hidden rounded-3xl bg-white/95 dark:bg-slate-900/80 backdrop-blur-md border border-[#FED7AA] dark:border-slate-800 shadow-soft hover:shadow-soft-lg transition-shadow duration-300 card-shine"
            >
              <div className="relative z-10 p-6 pb-4 flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FED7AA]/70 dark:bg-amber-500/20 flex items-center justify-center text-[#C2410C] dark:text-[#FED7AA] shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                    Resume / CV
                  </span>
                  <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white block">
                    Sanmati Mohan Kumar
                  </span>
                </div>
              </div>

              {/* Actionable Footer Strip */}
              <div className="relative z-10 px-6 py-3.5 bg-[#FED7AA]/35 dark:bg-slate-800/85 border-t border-[#FED7AA]/70 dark:border-slate-700/80 flex items-center justify-end gap-2.5">
                <a
                  href="/Sanmati_Mohan_Kumar_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('resume_view')}
                  className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-2xl bg-white/90 hover:bg-white dark:bg-slate-900/90 dark:hover:bg-slate-900 text-purple-950 dark:text-purple-200 text-xs font-bold border border-purple-300/60 dark:border-slate-700 transition-all shadow-2xs"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View</span>
                </a>
                <a
                  href="/Sanmati_Mohan_Kumar_Resume.pdf"
                  download="Sanmati_Mohan_Kumar_Resume.pdf"
                  onClick={() => trackEvent('resume_download')}
                  className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] hover:opacity-95 text-white text-xs font-bold shadow-xs transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
              </div>
            </motion.div>

            {/* Quick Location Pill */}
            <div className="p-4 rounded-3xl bg-white/75 dark:bg-slate-900/80 border border-[#BAE6FD]/80 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 flex items-center justify-between">
              <span className="font-semibold">Current Location:</span>
              <span className="font-bold text-slate-900 dark:text-white">Yishun, Singapore</span>
            </div>

          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="relative overflow-hidden p-6 sm:p-9 rounded-4xl bg-gradient-to-br from-white/95 via-[#f5f3ff]/85 to-[#ecfeff]/85 dark:bg-none dark:bg-slate-900/80 backdrop-blur-md border border-[#DDD6FE] dark:border-slate-800 shadow-soft-lg">
              <div className="relative z-10 mb-6">
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  Send a Message
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Fill out the form below and I will get back to you promptly.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                
                {/* Name Field */}
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                    Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={() => handleBlur('name')}
                    placeholder="Your full name"
                    className={`w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border text-slate-900 dark:text-white text-sm transition-all focus:outline-none ${
                      touched.name && errors.name
                        ? 'border-rose-400 focus:ring-2 focus:ring-rose-200'
                        : 'border-slate-200 dark:border-slate-700 focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900'
                    }`}
                  />
                  {touched.name && errors.name && (
                    <p className="text-xs text-rose-500 font-semibold mt-1 flex items-center space-x-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                    Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={() => handleBlur('email')}
                    placeholder="your.email@domain.com"
                    className={`w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border text-slate-900 dark:text-white text-sm transition-all focus:outline-none ${
                      touched.email && errors.email
                        ? 'border-rose-400 focus:ring-2 focus:ring-rose-200'
                        : 'border-slate-200 dark:border-slate-700 focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900'
                    }`}
                  />
                  {touched.email && errors.email && (
                    <p className="text-xs text-rose-500 font-semibold mt-1 flex items-center space-x-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Message Field with Formatting Toolbar */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      Message <span className="text-rose-500">*</span>
                    </label>
                    <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                      {formData.message.trim().length} chars
                    </span>
                  </div>

                  <div
                    className={`rounded-2xl bg-slate-50 dark:bg-slate-800/80 border transition-all overflow-hidden ${
                      touched.message && errors.message
                        ? 'border-rose-400 ring-2 ring-rose-200/70 dark:ring-rose-900/50'
                        : 'border-slate-200 dark:border-slate-700 focus-within:border-[#7C3AED] focus-within:ring-2 focus-within:ring-purple-200 dark:focus-within:ring-purple-900'
                    }`}
                  >
                    {/* Formatting Toolbar */}
                    <div
                      role="toolbar"
                      aria-label="Message formatting options"
                      className="flex flex-wrap items-center gap-1 px-3 py-2 bg-white/80 dark:bg-slate-900/70 border-b border-slate-200/80 dark:border-slate-700/80"
                    >
                      {[
                        { cmd: 'bold', icon: Bold, label: 'Bold' },
                        { cmd: 'italic', icon: Italic, label: 'Italic' },
                        { cmd: 'underline', icon: Underline, label: 'Underline' },
                        { cmd: 'strikeThrough', icon: Strikethrough, label: 'Strikethrough' },
                      ].map(({ cmd, icon: Icon, label }) => (
                        <button
                          key={cmd}
                          type="button"
                          title={label}
                          aria-label={label}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => applyFormat(cmd)}
                          className={`p-1.5 rounded-lg transition-colors ${
                            activeFormats[cmd]
                              ? 'bg-[#DDD6FE] dark:bg-purple-800/70 text-[#4c1d95] dark:text-purple-100'
                              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </button>
                      ))}

                      <span className="w-px h-4 bg-slate-200 dark:bg-slate-700 mx-1" />

                      {[
                        { cmd: 'insertUnorderedList', icon: List, label: 'Bulleted list' },
                        { cmd: 'insertOrderedList', icon: ListOrdered, label: 'Numbered list' },
                        { cmd: 'blockquote', icon: Quote, label: 'Quote' },
                        { cmd: 'inlineCode', icon: Code, label: 'Inline code' },
                      ].map(({ cmd, icon: Icon, label }) => (
                        <button
                          key={cmd}
                          type="button"
                          title={label}
                          aria-label={label}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => applyFormat(cmd)}
                          className={`p-1.5 rounded-lg transition-colors ${
                            activeFormats[cmd]
                              ? 'bg-[#DDD6FE] dark:bg-purple-800/70 text-[#4c1d95] dark:text-purple-100'
                              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </button>
                      ))}

                      <span className="w-px h-4 bg-slate-200 dark:bg-slate-700 mx-1" />

                      <button
                        type="button"
                        title="Insert link"
                        aria-label="Insert link"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => applyFormat('createLink')}
                        className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        <Link2 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        title="Clear formatting"
                        aria-label="Clear formatting"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => applyFormat('removeFormat')}
                        className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        <RemoveFormatting className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Editable Rich-Text Area */}
                    <div className="relative">
                      {!formData.message.trim() && (
                        <span className="absolute top-3 left-4 text-sm text-slate-400 dark:text-slate-500 pointer-events-none select-none">
                          Write your message here...
                        </span>
                      )}
                      <div
                        id="contact-message"
                        ref={editorRef}
                        contentEditable
                        role="textbox"
                        aria-label="Message"
                        aria-multiline="true"
                        aria-required="true"
                        suppressContentEditableWarning
                        onInput={handleEditorInput}
                        onKeyUp={syncEditorFormats}
                        onMouseUp={syncEditorFormats}
                        onBlur={() => handleBlur('message')}
                        className="w-full min-h-[140px] max-h-[260px] overflow-y-auto px-4 py-3 text-slate-900 dark:text-white text-sm focus:outline-none [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_blockquote]:border-l-2 [&_blockquote]:border-purple-400 [&_blockquote]:pl-3 [&_blockquote]:italic [&_a]:text-purple-600 [&_a]:dark:text-purple-300 [&_a]:underline"
                      />
                    </div>
                  </div>

                  {touched.message && errors.message && (
                    <p className="text-xs text-rose-500 font-semibold mt-1 flex items-center space-x-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Status Feedback Banners */}
                <AnimatePresence>
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="p-4 rounded-2xl bg-[#A7F3D0]/60 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 text-xs sm:text-sm font-semibold flex items-start space-x-2.5"
                    >
                      <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
                      <span>{statusMessage}</span>
                    </motion.div>
                  )}

                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="p-4 rounded-2xl bg-rose-100 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-700 text-rose-900 dark:text-rose-200 text-xs sm:text-sm font-semibold flex items-start space-x-2.5"
                    >
                      <AlertCircle className="w-5 h-5 shrink-0 text-rose-600 mt-0.5" />
                      <span>{statusMessage}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit Button (Dynamically enabled only when every field is valid) */}
                <div>
                  <button
                    type="submit"
                    disabled={!isFormValid || status === 'submitting'}
                    className={`w-full py-4 rounded-2xl font-bold text-sm shadow-soft transition-all duration-200 flex items-center justify-center space-x-2 ${
                      isFormValid && status !== 'submitting'
                        ? 'bg-gradient-to-r from-[#7C3AED] via-[#6366F1] to-[#3B82F6] text-white hover:shadow-soft-lg hover:scale-[1.01] active:scale-[0.99] cursor-pointer'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed opacity-80'
                    }`}
                  >
                    {status === 'submitting' ? (
                      <span className="flex items-center space-x-2">
                        <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        <span>Sending message...</span>
                      </span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                  {!isFormValid && (
                    <p className="text-[11px] text-center text-slate-400 dark:text-slate-500 mt-2">
                      Please complete all required fields correctly to enable the submit button.
                    </p>
                  )}
                </div>

              </form>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
