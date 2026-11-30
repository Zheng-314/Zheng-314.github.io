(function () {
  var form = document.querySelector('.contact-form');
  if (!form) return;

  var english = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var copy = english
    ? {
        required: 'Please fill in the required fields.',
        invalid: 'Please check the highlighted fields.',
        nameRequired: 'Enter your name.',
        contactRequired: 'Enter an email, phone number or WeChat ID.',
        emailInvalid: 'That email does not look right. Check the @ and domain.',
        phoneInvalid: 'A phone number should be 11 digits starting with 1.',
        wechatInvalid: 'A WeChat ID is 6-20 characters, starts with a letter, and may contain digits, underscores or hyphens.',
        typeRequired: 'Choose a type of partnership.',
        consentRequired: 'Please accept the privacy policy.',
        sending: 'Sending…',
        success: 'Thanks, we will get back to you within two working days.',
        failed: 'Sending failed. Please write to support@taloswork.ai.',
        rateLimited: 'Too many submissions. Try again later or email support@taloswork.ai.',
        mailto: 'Your mail app is opening. Send the message and we will reply within two working days.',
        typeLabels: { channel: 'Channel / reseller', enterprise: 'Enterprise purchase', content: 'Content / media', investment: 'Investment', other: 'Other' }
      }
    : {
        required: '请填写必填项。',
        invalid: '请检查标红的字段。',
        nameRequired: '请填写称呼。',
        contactRequired: '请填写邮箱、手机号或微信号。',
        emailInvalid: '邮箱格式不对，请检查 @ 和域名部分。',
        phoneInvalid: '手机号应为 11 位，以 1 开头。',
        wechatInvalid: '微信号应为 6–20 位，字母开头，可含数字、下划线或短横线。',
        typeRequired: '请选择合作类型。',
        consentRequired: '请勾选隐私政策。',
        sending: '正在发送…',
        success: '已收到，我们会在两个工作日内回复。',
        failed: '发送失败，请直接写信到 support@taloswork.ai。',
        rateLimited: '提交过于频繁，请一小时后再试，或直接写信到 support@taloswork.ai。',
        mailto: '已打开邮件客户端，发送后我们会在两个工作日内回复。',
        typeLabels: { channel: '渠道代理', enterprise: '企业采购', content: '内容与媒体', investment: '投资', other: '其他' }
      };

  var status = form.querySelector('.contact-status');
  var button = form.querySelector('.contact-submit');

  // 未选择时把「请选择」调灰，选完恢复深色
  var typeSelect = form.elements.type;
  function syncSelectTone() {
    if (typeSelect) typeSelect.classList.toggle('is-placeholder', !typeSelect.value);
  }
  if (typeSelect) {
    typeSelect.addEventListener('change', syncSelectTone);
    syncSelectTone();
  }

  function setStatus(text, state) {
    if (!status) return;
    status.textContent = text || '';
    status.classList.toggle('is-error', state === 'error');
    status.classList.toggle('is-success', state === 'success');
  }

  function fields() {
    return {
      name: form.elements.name.value.trim(),
      company: form.elements.company.value.trim(),
      contact: form.elements.contact.value.trim(),
      type: form.elements.type.value,
      message: form.elements.message.value.trim(),
      consent: form.elements.consent.checked,
      website: form.elements.website.value
    };
  }

  function setFieldError(el, message) {
    if (!el) return;
    var holder = el.parentNode;
    var tip = holder.querySelector('.contact-field-error');
    if (!message) {
      el.classList.remove('is-invalid');
      if (tip) tip.remove();
      return;
    }
    if (!tip) {
      tip = document.createElement('p');
      tip.className = 'contact-field-error';
      holder.appendChild(tip);
    }
    tip.textContent = message;
    el.classList.add('is-invalid');
  }

  // 一个输入框收三种联系方式，按内容判断类型并给出对应提示
  function contactError(value) {
    if (!value) return copy.contactRequired;

    // 含 @ 的按邮箱处理
    if (value.indexOf('@') !== -1) {
      return /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(value) ? '' : copy.emailInvalid;
    }

    // 去掉空格和短横线后是纯数字的，按手机号处理
    var digits = value.replace(/[\s-]/g, '');
    if (/^\d+$/.test(digits)) {
      return /^1[3-9]\d{9}$/.test(digits) ? '' : copy.phoneInvalid;
    }

    // 其余按微信号处理：字母开头，6–20 位
    return /^[A-Za-z][A-Za-z0-9_-]{5,19}$/.test(value) ? '' : copy.wechatInvalid;
  }

  function validate(data) {
    var invalid = [];
    var nameError = data.name ? '' : copy.nameRequired;
    var contactErr = contactError(data.contact);
    var typeError = data.type ? '' : copy.typeRequired;

    setFieldError(form.elements.name, nameError);
    setFieldError(form.elements.contact, contactErr);
    setFieldError(form.elements.type, typeError);

    if (nameError) invalid.push('name');
    if (contactErr) invalid.push('contact');
    if (typeError) invalid.push('type');

    var consent = form.elements.consent;
    if (!data.consent) invalid.push('consent');
    return invalid;
  }

  function mailto(data) {
    var typeLabel = copy.typeLabels[data.type] || data.type;
    var subject = (english ? 'Partnership enquiry' : '合作咨询') + ' · ' + data.name + ' · ' + typeLabel;
    var lines = [
      (english ? 'Name: ' : '称呼：') + data.name,
      (english ? 'Company: ' : '公司或团队：') + (data.company || '-'),
      (english ? 'Contact: ' : '联系方式：') + data.contact,
      (english ? 'Type: ' : '合作类型：') + typeLabel,
      '',
      data.message || '-'
    ];
    return 'mailto:support@taloswork.ai?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
  }

  ['name', 'contact', 'type'].forEach(function (key) {
    var el = form.elements[key];
    if (!el) return;
    el.addEventListener('input', function () {
      setFieldError(el, '');
    });
    el.addEventListener('change', function () {
      setFieldError(el, '');
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var data = fields();

    if (data.website) return; // 隐藏字段有值，视为机器人

    var invalid = validate(data);
    if (invalid.length) {
      setStatus(invalid.indexOf('consent') !== -1 ? copy.consentRequired : copy.invalid, 'error');
      var first = form.elements[invalid[0]];
      if (first && first.focus) first.focus();
      return;
    }

    var endpoint = form.getAttribute('data-endpoint');
    if (!endpoint) {
      window.location.href = mailto(data);
      setStatus(copy.mailto, 'success');
      return;
    }

    button.disabled = true;
    setStatus(copy.sending);

    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: data.name,
        company: data.company,
        contact: data.contact,
        type: data.type,
        message: data.message,
        source: window.location.href,
        website: data.website
      })
    })
      .then(function (response) {
        if (response.status === 429) throw new Error('rate_limited');
        if (!response.ok) throw new Error('bad status');
        form.reset();
        setStatus(copy.success, 'success');
      })
      .catch(function (error) {
        setStatus(error && error.message === 'rate_limited' ? copy.rateLimited : copy.failed, 'error');
      })
      .then(function () {
        button.disabled = false;
      });
  });
})();
