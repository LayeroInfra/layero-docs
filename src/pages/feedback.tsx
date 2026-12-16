/**
 * «Сообщить об ошибке» — форма для людей и запасной путь для агентов
 * (core T-20261215-2, п. 4б; решение владельца 16.12).
 *
 * Зачем:
 *  * ChatGPT и другие агенты без MCP не могут отправить отчёт сами — они дают
 *    человеку ссылку на эту страницу с заполненными полями;
 *  * Codex в режиме exec отменяет вызов `report_docs_issue` («interactive
 *    approval is unavailable»), и отчёт терялся; MCP теперь возвращает ссылку
 *    сюда (mcp docs_feedback.form_link);
 *  * человек на странице документации — из подвала статьи, страница
 *    подставляется сама.
 *
 * Поля из адреса: kind, page, quote, problem, evidence, workaround, effect.
 * Отправка — POST api.layero.ru/public/docs-feedback (source: web), та же
 * очередь и тот же Inbox, что у агентов. Никаких данных сверх формы.
 */
import React, {type ReactNode, useEffect, useState} from 'react';
import Layout from '@theme/Layout';
import Translate, {translate} from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './feedback.module.css';

const API = 'https://api.layero.ru/public/docs-feedback';
const DOCS = 'https://docs.layero.ru/';
const KINDS = ['docs', 'bug', 'confusing_error', 'missing_feature'] as const;
type Kind = (typeof KINDS)[number];
type Fields = {kind: Kind; page: string; quote: string; problem: string; evidence: string;
  workaround: string; effect: string};
const EMPTY: Fields = {kind: 'docs', page: '', quote: '', problem: '', evidence: '',
  workaround: '', effect: ''};
const MAX_TOTAL = 1000;

function kindLabel(kind: Kind): string {
  switch (kind) {
    case 'docs':
      return translate({id: 'feedback.kind.docs', message: 'Ошибка или пробел в документации'});
    case 'bug':
      return translate({id: 'feedback.kind.bug', message: 'Ошибка платформы, CLI или MCP'});
    case 'confusing_error':
      return translate({id: 'feedback.kind.confusing_error', message: 'Непонятное сообщение об ошибке'});
    default:
      return translate({id: 'feedback.kind.missing_feature', message: 'Не хватает возможности'});
  }
}

type State = {status: 'idle' | 'sending' | 'sent' | 'error'; message?: string};

export default function Feedback(): ReactNode {
  const {i18n} = useDocusaurusContext();
  const [f, setF] = useState<Fields>(EMPTY);
  const [state, setState] = useState<State>({status: 'idle'});

  // Поля из адреса; страница — из адреса или из перехода со статьи.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const next: Fields = {...EMPTY};
    for (const key of Object.keys(EMPTY) as (keyof Fields)[]) {
      const v = q.get(key);
      if (v) (next as Record<string, string>)[key] = v;
    }
    if (!KINDS.includes(next.kind)) next.kind = 'docs';
    if (!next.page && document.referrer.startsWith(DOCS)) next.page = document.referrer;
    setF(next);
  }, []);

  const total = f.page.length + f.quote.length + f.problem.length + f.evidence.length
    + f.workaround.length + f.effect.length;
  const set = (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setF({...f, [key]: e.target.value});

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState({status: 'sending'});
    const page = f.page.trim() && f.page.trim().startsWith(DOCS) ? f.page.trim() : 'none';
    try {
      const r = await fetch(API, {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify({...f, page, source: 'web', locale: i18n.currentLocale}),
      });
      if (r.status === 202) {
        setState({status: 'sent'});
        return;
      }
      const body = await r.json().catch(() => ({}));
      setState({
        status: 'error',
        message: r.status === 429
          ? translate({id: 'feedback.error.limit', message: 'С этого адреса уже отправлено много сообщений за час. Попробуйте позже.'})
          : String(body.message || r.status),
      });
    } catch {
      setState({status: 'error', message: translate({id: 'feedback.error.network', message: 'Не удалось отправить. Проверьте соединение и попробуйте ещё раз.'})});
    }
  }

  const title = translate({id: 'feedback.title', message: 'Сообщить об ошибке'});
  return (
    <Layout title={title} description={translate({id: 'feedback.description', message: 'Сообщите Layero об ошибке в документации или на платформе.'})}>
      <main className={styles.wrap}>
        <h1>{title}</h1>
        {state.status === 'sent' ? (
          <div className={styles.done} role="status">
            <p className={styles.doneTitle}>
              <Translate id="feedback.sent.title">Спасибо, сообщение у нас</Translate>
            </p>
            <p>
              <Translate id="feedback.sent.text">Мы проверим его запуском и исправим документацию или платформу. Ответа на эту форму не будет — если нужен ответ, напишите в поддержку.</Translate>
            </p>
          </div>
        ) : (
          <form className={styles.form} onSubmit={submit}>
            <p className={styles.lead}>
              <Translate id="feedback.lead">Одно сообщение — одна проблема. Не пишите сюда пароли, токены и код проекта.</Translate>
            </p>
            <label className={styles.field}>
              <span><Translate id="feedback.field.kind">Что случилось</Translate></span>
              <select value={f.kind} onChange={set('kind')}>
                {KINDS.map((k) => <option key={k} value={k}>{kindLabel(k)}</option>)}
              </select>
            </label>
            <label className={styles.field}>
              <span><Translate id="feedback.field.page">Страница документации</Translate></span>
              <input type="url" value={f.page} onChange={set('page')} maxLength={500}
                placeholder="https://docs.layero.ru/…" />
            </label>
            <label className={styles.field}>
              <span><Translate id="feedback.field.problem">Что не так</Translate></span>
              <textarea required rows={5} value={f.problem} onChange={set('problem')} maxLength={600}
                placeholder={translate({id: 'feedback.placeholder.problem', message: 'Что написано или что произошло — и как должно быть'})} />
            </label>
            <label className={styles.field}>
              <span><Translate id="feedback.field.quote">Цитата со страницы</Translate> <em><Translate id="feedback.optional">необязательно</Translate></em></span>
              <input value={f.quote} onChange={set('quote')} maxLength={300} />
            </label>
            <label className={styles.field}>
              <span><Translate id="feedback.field.evidence">Команда и что она вернула</Translate> <em><Translate id="feedback.optional">необязательно</Translate></em></span>
              <textarea rows={3} value={f.evidence} onChange={set('evidence')} maxLength={600} />
            </label>
            <div className={styles.footer}>
              <span className={total > MAX_TOTAL ? styles.over : styles.count}>{total} / {MAX_TOTAL}</span>
              <button type="submit" className={styles.submit}
                disabled={state.status === 'sending' || !f.problem.trim() || total > MAX_TOTAL}>
                {state.status === 'sending'
                  ? <Translate id="feedback.sending">Отправляем…</Translate>
                  : <Translate id="feedback.submit">Отправить</Translate>}
              </button>
            </div>
            {state.status === 'error' && <p className={styles.error} role="alert">{state.message}</p>}
          </form>
        )}
      </main>
    </Layout>
  );
}
