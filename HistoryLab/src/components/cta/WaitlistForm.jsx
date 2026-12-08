import { CTA_COPY } from '../../data/ctaCopy';
import PrimaryButton from '../ui/PrimaryButton';
import '../../styles/cta/WaitlistForm.css';

/**
 * Stacked email waitlist form and confirmation message inside the Library Card.
 * Keeps both states in the same grid cell so card height never jumps on submit.
 */
export default function WaitlistForm({ form }) {
  const {
    email,
    honeypot,
    errorMessage,
    submittedEmail,
    isSubmitting,
    isSuccess,
    hasError,
    inputRef,
    confirmationHeadingRef,
    handleEmailChange,
    handleHoneypotChange,
    handleSubmit,
  } = form;

  return (
    <div className="waitlist-form__stack">
      <form
        className={[
          'waitlist-form__form',
          isSuccess ? 'waitlist-form__form--hidden' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        onSubmit={handleSubmit}
        noValidate
        inert={isSuccess ? true : undefined}
        aria-hidden={isSuccess ? true : undefined}
      >
        <div className="waitlist-form__field">
          <label htmlFor="waitlist-email" className="waitlist-form__label">
            {CTA_COPY.emailLabel}
          </label>

          <input
            ref={inputRef}
            id="waitlist-email"
            className={[
              'waitlist-form__input',
              hasError ? 'waitlist-form__input--error' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            enterKeyHint="send"
            placeholder={CTA_COPY.emailPlaceholder}
            value={email}
            onChange={handleEmailChange}
            aria-invalid={hasError ? 'true' : undefined}
            aria-describedby={hasError ? 'waitlist-email-error' : undefined}
            required
          />

          {/* Off-screen honeypot trap (never display: none) */}
          <input
            type="text"
            name="website"
            className="waitlist-form__honeypot"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={honeypot}
            onChange={handleHoneypotChange}
          />

          <div className="waitlist-form__feedback" aria-live="polite">
            {hasError && (
              <p id="waitlist-email-error" className="waitlist-form__error">
                {errorMessage}
              </p>
            )}
          </div>
        </div>

        <PrimaryButton
          type="submit"
          disabled={isSubmitting}
          ariaBusy={isSubmitting}
          className="waitlist-form__submit"
        >
          {isSubmitting ? CTA_COPY.submitBusy : CTA_COPY.submitIdle}
        </PrimaryButton>

        <p className="waitlist-form__purpose">{CTA_COPY.purposeLine}</p>
      </form>

      <div
        className={[
          'waitlist-form__confirmation',
          isSuccess ? 'waitlist-form__confirmation--visible' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        aria-live="polite"
        inert={!isSuccess ? true : undefined}
        aria-hidden={!isSuccess ? true : undefined}
      >
        <h3
          ref={confirmationHeadingRef}
          tabIndex={-1}
          className="waitlist-form__confirm-heading"
        >
          {CTA_COPY.confirmationHeading}
        </h3>
        <p className="waitlist-form__confirm-body">
          {CTA_COPY.confirmationBodyPrefix}
          <span className="waitlist-form__confirm-email">{submittedEmail}</span>
          {CTA_COPY.confirmationBodySuffix}
        </p>
      </div>
    </div>
  );
}
