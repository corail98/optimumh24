/* ============================================================
   hubspot.js — Contact creation, Deal pipeline, Order notification
   Replace HUBSPOT_PORTAL_ID and HUBSPOT_PIPELINE_ID with real values.
   ============================================================ */
(function () {
  'use strict';

  const CONFIG = {
    portalId:   '443060039',
    pipelineId: 'default',
    stageId:    'appointmentscheduled', // "En attente de paiement"
    apiBase:    'https://api.hsforms.com/submissions/v3/integration/submit',
    formId:     '13e0c6e7-09ed-40aa-8d3c-e89fd8883085',
  };

  /* ===== Internal helpers ===== */
  function post(url, body) {
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  }

  function buildLineItemsNote(items) {
    return items.map(i => `• ${i.name}${i.variant ? ' (' + i.variant + ')' : ''} ×${i.qty}`).join('\n');
  }

  /* ===== HubSpot Forms API submission ===== */
  // Submits an order as a HubSpot form submission (no private API key required).
  // Maps to a HubSpot form that creates/updates a contact and fires a workflow.
  function submitViaForm(order) {
    if (!CONFIG.portalId || !CONFIG.formId) {
      console.warn('[HubSpot] Portal ID or Form ID not configured — skipping HubSpot submission.');
      return Promise.resolve();
    }

    const totalLabel = order.region === 'PF'
      ? order.totalXPF + ' XPF'
      : order.totalEUR + ' EUR';

    const fields = [
      { name: 'firstname',       value: order.prenom },
      { name: 'lastname',        value: order.nom },
      { name: 'email',           value: order.email },
      { name: 'phone',           value: order.tel },
      { name: 'order_reference', value: order.ref },
      { name: 'order_total',     value: totalLabel },
      { name: 'payment_method',  value: order.payment },
      { name: 'delivery_method', value: order.delivery },
      { name: 'order_region',    value: order.region },
      { name: 'order_items',     value: buildLineItemsNote(order.items) },
      { name: 'message',         value: order.message || '' },
    ];

    const payload = {
      fields,
      context: {
        pageUri:  window.location.href,
        pageName: 'Commande Boutique OptimumH24',
      },
      legalConsentOptions: {
        consent: {
          consentToProcess: true,
          text: 'J\'accepte le traitement de mes données pour le traitement de cette commande.',
          communications: [{ value: true, subscriptionTypeId: 999, text: 'Suivi de commande OptimumH24' }],
        },
      },
    };

    const url = `${CONFIG.apiBase}/${CONFIG.portalId}/${CONFIG.formId}`;
    return post(url, payload)
      .then(res => {
        if (!res.ok) console.warn('[HubSpot] Form submission returned', res.status);
      })
      .catch(err => console.warn('[HubSpot] Form submission error:', err));
  }

  /* ===== Main entry point ===== */
  // Called by boutique.js after checkout form validation.
  function submitOrder(order) {
    return submitViaForm(order);
  }

  /* ===== Bilan / Contact forms ===== */
  // Generic form submission for bilan-forme + coaching + VIP contact forms.
  function submitContactForm(formId, fields, pageUri, pageName) {
    if (!CONFIG.portalId) {
      console.warn('[HubSpot] Portal ID not configured — skipping contact form.');
      return Promise.resolve();
    }
    const payload = {
      fields,
      context: { pageUri: pageUri || window.location.href, pageName: pageName || document.title },
    };
    return post(`${CONFIG.apiBase}/${CONFIG.portalId}/${formId}`, payload)
      .then(res => { if (!res.ok) console.warn('[HubSpot] Contact form returned', res.status); })
      .catch(err => console.warn('[HubSpot] Contact form error:', err));
  }

  /* ===== Public API ===== */
  window.Hubspot = { submitOrder, submitContactForm, CONFIG };

})();
