(() => {
  const form = document.getElementById('callback-form');
  if (!form) return;
  const phone = form.querySelector('[name="phone"]');
  const consent = form.querySelector('[name="consent"]');
  const submit = form.querySelector('#lead-submit');
  const status = form.querySelector('#lead-status');
  const fields = form.querySelector('#callback-fields');
  const update = () => {
    submit.disabled = phone.value.replace(/\D/g, '').length < 10 || !consent.checked;
  };
  fields.disabled = false;
  phone.addEventListener('input', update);
  consent.addEventListener('change', update);
  update();
  form.addEventListener('submit', event => {
    event.preventDefault();
    update();
    if (submit.disabled) {
      status.textContent = 'Укажите телефон и отметьте согласие.';
      status.dataset.kind = 'error';
      return;
    }
    const data = new FormData(form);
    const lines = ['Здравствуйте! Хочу записаться или узнать стоимость.', 'Мой телефон: ' + data.get('phone')];
    for (const [key, label] of [['name','Имя'], ['car','Автомобиль'], ['service','Услуга'], ['comment','Комментарий']]) {
      const value = String(data.get(key) || '').trim();
      if (value) lines.push(label + ': ' + value);
    }
    status.textContent = 'Откроется SMS с заполненной заявкой. Проверьте текст и нажмите «Отправить» в приложении сообщений.';
    status.dataset.kind = 'success';
    window.location.href = 'sms:+79265609660?body=' + encodeURIComponent(lines.join('\n'));
  });
})();
