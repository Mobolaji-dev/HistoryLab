import { useCallback, useEffect, useRef, useState } from 'react';
import { CTA_COPY } from '../data/ctaCopy';
import { submitEmail } from '../services/waitlist';
import { trackEvent } from '../utils/track';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * State machine for the waitlist form ('idle' | 'submitting' | 'success' | 'error').
 * Handles inline validation, honeypot trapping, double-submit prevention, and
 * accessible focus management without ever logging email addresses.
 */
export function useWaitlistForm() {
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState('');

  const inputRef = useRef(null);
  const confirmationHeadingRef = useRef(null);
  const isSubmittingRef = useRef(false);

  // Move focus to the confirmation heading once the success state becomes visible.
  useEffect(() => {
    if (status !== 'success') {
      return undefined;
    }

    const frameId = window.requestAnimationFrame(() => {
      if (confirmationHeadingRef.current) {
        confirmationHeadingRef.current.focus();
      }
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [status]);

  const handleEmailChange = useCallback((event) => {
    setEmail(event.target.value);
    setErrorMessage('');
    setStatus((current) => (current === 'error' ? 'idle' : current));
  }, []);

  const handleHoneypotChange = useCallback((event) => {
    setHoneypot(event.target.value);
  }, []);

  const handleSubmit = useCallback(
    async (event) => {
      event.preventDefault();

      if (isSubmittingRef.current || status === 'success') {
        return;
      }

      // Silently pretend success for automated bots that fill the off-screen honeypot.
      if (honeypot.trim().length > 0) {
        setSubmittedEmail(email.trim() || 'you');
        setErrorMessage('');
        setStatus('success');
        return;
      }

      const trimmedEmail = email.trim();
      trackEvent('waitlist_attempt');

      if (!trimmedEmail) {
        setStatus('error');
        setErrorMessage(CTA_COPY.validationEmpty);
        trackEvent('waitlist_error', { errorType: 'empty' });
        if (inputRef.current) {
          inputRef.current.focus();
        }
        return;
      }

      if (!EMAIL_PATTERN.test(trimmedEmail)) {
        setStatus('error');
        setErrorMessage(CTA_COPY.validationInvalid);
        trackEvent('waitlist_error', { errorType: 'invalid' });
        if (inputRef.current) {
          inputRef.current.focus();
        }
        return;
      }

      isSubmittingRef.current = true;
      setStatus('submitting');
      setErrorMessage('');

      const result = await submitEmail(trimmedEmail);
      isSubmittingRef.current = false;

      if (result.ok) {
        setSubmittedEmail(trimmedEmail);
        setErrorMessage('');
        setStatus('success');
        trackEvent('waitlist_success');
        return;
      }

      setStatus('error');
      setErrorMessage(result.message);
      trackEvent('waitlist_error', { errorType: 'submit_failed' });
    },
    [email, honeypot, status]
  );

  return {
    email,
    honeypot,
    status,
    errorMessage,
    submittedEmail,
    isSubmitting: status === 'submitting',
    isSuccess: status === 'success',
    hasError: status === 'error' && Boolean(errorMessage),
    inputRef,
    confirmationHeadingRef,
    handleEmailChange,
    handleHoneypotChange,
    handleSubmit,
  };
}
