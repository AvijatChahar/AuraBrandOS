import { supabase } from './supabase-client.js';

(() => {
  // Verify Supabase client initialization (used for connection check & future features)
  window.supabaseClient = supabase;

  // Dialog management for Services, Blog, and Sign up
  const dialogTriggers = document.querySelectorAll('[data-dialog]');
  const mobileMenu = document.getElementById('mobile-menu');

  dialogTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const targetId = trigger.getAttribute('data-dialog');
      const dialog = document.getElementById(targetId);
      if (mobileMenu && mobileMenu.matches(':popover-open')) {
        mobileMenu.hidePopover();
      }
      if (dialog && typeof dialog.showModal === 'function') {
        dialog.showModal();
      }
    });
  });

  document.querySelectorAll('.modal-dialog').forEach((dialog) => {
    const closeBtn = dialog.querySelector('[data-close]');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => dialog.close());
    }
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  });

  // Social bar highlight jump
  const socialBar = document.getElementById('social-bar');
  const highlightSocial = () => {
    if (mobileMenu && mobileMenu.matches(':popover-open')) {
      mobileMenu.hidePopover();
    }
    if (!socialBar) return;
    socialBar.classList.add('is-highlighted');
    window.setTimeout(() => socialBar.classList.remove('is-highlighted'), 1200);
  };

  document.getElementById('social-jump')?.addEventListener('click', highlightSocial);
  document.getElementById('mobile-social-jump')?.addEventListener('click', highlightSocial);

  async function saveToWishlist({ email, brandName = null, goal = null, source = 'connect' }) {
    const { error: insertError } = await supabase
      .from('wishlist')
      .insert([{ email, brand_name: brandName, goal, source }]);

    if (insertError) {
      if (insertError.code === '23505') {
        return { ok: true, duplicate: true, emailSent: false };
      }
      throw insertError;
    }

    const { data: fnData, error: fnError } = await supabase.functions.invoke(
      'send-wishlist-email',
      { body: { email, brandName } }
    );

    return {
      ok: true,
      duplicate: false,
      emailSent: !fnError && Boolean(fnData?.sent),
    };
  }

  // Hero Connect form validation & submission
  const connectForm = document.getElementById('connect-form');
  const connectInput = document.getElementById('connect-email');
  const connectFeedback = document.getElementById('connect-feedback');
  const connectButton = document.getElementById('connect-submit');

  if (connectForm && connectInput && connectFeedback && connectButton) {
    connectInput.addEventListener('input', () => {
      connectInput.setCustomValidity('');
      connectFeedback.textContent = '';
      connectFeedback.className = 'form-feedback';
    });

    connectForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const value = connectInput.value.trim();

      if (!value || !connectInput.checkValidity()) {
        connectInput.setCustomValidity('Please enter a valid email address.');
        connectFeedback.textContent = 'Enter a valid email address to connect.';
        connectFeedback.className = 'form-feedback is-error';
        connectInput.focus();
        return;
      }

      connectButton.disabled = true;
      connectFeedback.textContent = 'Connecting...';
      connectFeedback.className = 'form-feedback';

      try {
        const result = await saveToWishlist({ email: value, source: 'connect' });
        if (result.duplicate) {
          connectFeedback.textContent = `${value} is already on the wishlist.`;
        } else if (result.emailSent) {
          connectFeedback.textContent = `Connected ${value} — confirmation email sent!`;
        } else {
          connectFeedback.textContent = `Connected ${value} — early access invite queued.`;
        }
        connectFeedback.className = 'form-feedback is-success';
        connectForm.reset();
      } catch (err) {
        connectFeedback.textContent = err?.message || 'Could not save right now. Please try again.';
        connectFeedback.className = 'form-feedback is-error';
      } finally {
        connectButton.disabled = false;
      }
    });
  }

  // Sign up modal form
  const signupForm = document.getElementById('signup-form');
  const signupFeedback = document.getElementById('signup-feedback');

  if (signupForm && signupFeedback) {
    signupForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const brandInput = document.getElementById('signup-name');
      const emailInput = document.getElementById('signup-email');
      const goalInput = document.getElementById('signup-focus');
      const submitBtn = signupForm.querySelector('button[type="submit"]');

      if (!brandInput.checkValidity()) {
        signupFeedback.textContent = 'Please enter your founder or brand name.';
        signupFeedback.className = 'form-feedback is-error';
        brandInput.focus();
        return;
      }

      if (!emailInput.checkValidity()) {
        signupFeedback.textContent = 'Please enter a valid work email.';
        signupFeedback.className = 'form-feedback is-error';
        emailInput.focus();
        return;
      }

      const brandName = brandInput.value.trim();
      const email = emailInput.value.trim();
      const goal = goalInput ? goalInput.value : null;

      if (submitBtn) submitBtn.disabled = true;
      signupFeedback.textContent = 'Reserving workspace...';
      signupFeedback.className = 'form-feedback';

      try {
        const result = await saveToWishlist({
          email,
          brandName,
          goal,
          source: 'signup',
        });
        if (result.duplicate) {
          signupFeedback.textContent = `${email} is already registered on the wishlist.`;
        } else if (result.emailSent) {
          signupFeedback.textContent = `Workspace reserved for ${brandName} — check your inbox!`;
        } else {
          signupFeedback.textContent = `Workspace reserved for ${brandName}.`;
        }
        signupFeedback.className = 'form-feedback is-success';
        signupForm.reset();
      } catch (err) {
        signupFeedback.textContent = err?.message || 'Could not reserve workspace. Please try again.';
        signupFeedback.className = 'form-feedback is-error';
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }
})();
