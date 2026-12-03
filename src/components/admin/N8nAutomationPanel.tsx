import React, { useEffect, useState } from 'react';
import {
  Activity,
  CheckCircle2,
  Copy,
  Key,
  RefreshCw,
  Save,
  Send,
  Webhook,
  Workflow,
  XCircle,
  Zap
} from 'lucide-react';
import {
  API_BASE_URL,
  n8nApi,
  N8nConfigState,
  N8nDeliveryLog,
  N8nEventToggles
} from '../../services/api';
import { useLanguage } from '../../contexts/LanguageContext';

interface N8nAutomationPanelProps {
  onShowToast?: (msg: string, type: 'success' | 'error' | 'info') => void;
}

const DEFAULT_N8N_STATE: N8nConfigState = {
  enabled: false,
  webhookUrl: '',
  hasSecret: false,
  events: {
    orderCreated: true,
    orderStatusUpdated: true,
    chatMessage: true,
    returnCreated: true
  },
  updatedAt: null,
  source: 'default'
};

export const N8nAutomationPanel: React.FC<N8nAutomationPanelProps> = ({ onShowToast }) => {
  const { t, language } = useLanguage();
  const [config, setConfig] = useState<N8nConfigState>(DEFAULT_N8N_STATE);
  const [logs, setLogs] = useState<N8nDeliveryLog[]>([]);
  const [secretInput, setSecretInput] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const notify = (msg: string, type: 'success' | 'error' | 'info' = 'info') => {
    if (onShowToast) onShowToast(msg, type);
  };

  const loadN8nData = async () => {
    setIsLoading(true);
    try {
      const data = await n8nApi.getConfig();
      if (data?.config) setConfig(data.config);
      setLogs(data?.logs || []);
    } catch (err: any) {
      notify(err?.message || t('Failed to load n8n settings', 'n8n সেটিংস লোড করা যায়নি'), 'error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadN8nData();
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const saved = await n8nApi.updateConfig({
        enabled: config.enabled,
        webhookUrl: config.webhookUrl.trim(),
        ...(secretInput.trim() ? { secret: secretInput.trim() } : {}),
        events: config.events
      });
      setConfig(saved);
      setSecretInput('');
      notify(t('n8n automation settings saved!', 'n8n অটোমেশন সেটিংস সংরক্ষিত হয়েছে!'), 'success');
    } catch (err: any) {
      notify(err?.message || t('Failed to save n8n settings', 'n8n সেটিংস সেভ করা যায়নি'), 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleClearSecret = async () => {
    setIsSaving(true);
    try {
      const saved = await n8nApi.updateConfig({ clearSecret: true });
      setConfig(saved);
      setSecretInput('');
      notify(t('n8n webhook secret cleared', 'n8n সিক্রেট কী মুছে ফেলা হয়েছে'), 'info');
    } catch (err: any) {
      notify(err?.message || t('Failed to clear secret', 'সিক্রেট মুছতে ব্যর্থ হয়েছে'), 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleTestPing = async () => {
    if (!config.webhookUrl.trim()) {
      notify(t('Please enter an n8n Webhook URL first', 'আগে একটি n8n Webhook URL দিন'), 'error');
      return;
    }
    setIsTesting(true);
    setTestResult(null);
    try {
      const res = await n8nApi.testWebhook(config.webhookUrl.trim());
      const ok = Boolean(res?.success);
      const r = res?.result || {};
      const msg = ok
        ? t(
            `Delivered! HTTP ${r.statusCode} in ${r.latencyMs}ms`,
            `সফলভাবে পাঠানো হয়েছে! HTTP ${r.statusCode} (${r.latencyMs}ms)`
          )
        : r.error || t('Webhook test failed', 'Webhook টেস্ট ব্যর্থ হয়েছে');
      setTestResult({ ok, message: msg });
      notify(msg, ok ? 'success' : 'error');
      await loadN8nData();
    } catch (err: any) {
      const msg = err?.message || t('Webhook test failed', 'Webhook টেস্ট ব্যর্থ হয়েছে');
      setTestResult({ ok: false, message: msg });
      notify(msg, 'error');
    } finally {
      setIsTesting(false);
    }
  };

  const inboundEndpoint = `${API_BASE_URL || window.location.origin}/api/n8n/inbound`;

  const copyText = (value: string, label: string) => {
    navigator.clipboard?.writeText(value);
    notify(`${label} ${t('copied!', 'কপি হয়েছে!')}`, 'success');
  };

  const toggleEvent = (key: keyof N8nEventToggles) => {
    setConfig((prev) => ({
      ...prev,
      events: {
        ...prev.events,
        [key]: !prev.events[key]
      }
    }));
  };

  return (
    <div className="space-y-6">
      <div className="bg-[#15151c] border border-white/10 rounded-[32px] p-8 md:p-10 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
          <div>
            <h3 className="text-xl font-black text-white uppercase flex items-center gap-3">
              <Workflow className="text-brand-orange" size={22} />{' '}
              {t('n8n Workflow Automation', 'n8n ওয়ার্কফ্লো অটোমেশন')}
            </h3>
            <p className="text-xs text-white/45 mt-1">
              {t(
                'Connect Zentro events (orders, support chats, returns) to n8n workflows via signed webhooks, and allow n8n to trigger store actions back.',
                'অর্ডার, সাপোর্ট চ্যাট ও রিটার্ন ইভেন্টগুলো সাইন্ড ওয়েবхуকের মাধ্যমে n8n ওয়ার্কফ্লোতে পাঠান এবং n8n থেকে স্টোর অ্যাকশন পরিচালনা করুন।'
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setConfig((prev) => ({ ...prev, enabled: !prev.enabled }))}
            className={`px-4 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
              config.enabled
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'bg-white/5 text-white/50 border border-white/10'
            }`}
          >
            <Zap size={14} />
            {config.enabled
              ? t('n8n Active', 'n8n চালু আছে')
              : t('n8n Paused', 'n8n বন্ধ আছে')}
          </button>
        </div>

        {/* Webhook URL + Secret */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-white/60 block">
              {t('n8n Webhook URL (POST)', 'n8n ওয়েবহুক URL (POST)')}
            </label>
            <div className="relative">
              <Webhook size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/35" />
              <input
                type="url"
                value={config.webhookUrl}
                onChange={(e) => setConfig((prev) => ({ ...prev, webhookUrl: e.target.value }))}
                placeholder="https://your-instance.app.n8n.cloud/webhook/zentro-events"
                className="w-full bg-[#0d0d12] border border-white/10 focus:border-brand-orange rounded-2xl pl-11 pr-4 py-3.5 text-xs font-mono text-white outline-none"
              />
            </div>
            <span className="text-[10px] text-white/35 font-mono block">
              {t(
                'Paste your Production or Test Webhook URL from an n8n Webhook node.',
                'n8n Webhook নোড থেকে পাওয়া Production বা Test Webhook URL এখানে দিন।'
              )}
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-black uppercase tracking-widest text-white/60 block">
                {t('Shared Secret (X-N8N-Secret / HMAC)', 'শেয়ার্ড সিক্রেট কী')}
              </label>
              {config.hasSecret && (
                <button
                  type="button"
                  onClick={handleClearSecret}
                  className="text-[10px] font-mono text-rose-400 hover:text-rose-300 cursor-pointer"
                >
                  {t('Clear saved secret', 'সেভ করা সিক্রেট মুছুন')}
                </button>
              )}
            </div>
            <div className="relative">
              <Key size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/35" />
              <input
                type="password"
                value={secretInput}
                onChange={(e) => setSecretInput(e.target.value)}
                placeholder={
                  config.hasSecret
                    ? t('•••••••• (secret configured — leave blank to keep)', '•••••••• (সিক্রেট সেট আছে — অপরিবর্তিত রাখতে খালি রাখুন)')
                    : t('Optional secret key for signing & inbound auth', 'ঐচ্ছিক সিক্রেট কী (HMAC ও ইনবাউন্ড ভেরিফিকেশনের জন্য)')
                }
                className="w-full bg-[#0d0d12] border border-white/10 focus:border-brand-orange rounded-2xl pl-11 pr-4 py-3.5 text-xs font-mono text-white outline-none"
              />
            </div>
            <span className="text-[10px] text-white/35 font-mono block">
              {t(
                'Sent as X-N8N-Secret & X-Zentro-Signature (HMAC-SHA256). Required for /api/n8n/inbound.',
                'আউটবাউন্ডে X-N8N-Secret ও X-Zentro-Signature পাঠানো হয় এবং ইনবাউন্ড রিকোয়েস্টে যাচাই হয়।'
              )}
            </span>
          </div>
        </div>

        {/* Event Triggers */}
        <div className="space-y-3">
          <span className="text-[10px] font-black uppercase tracking-widest text-white/60 block">
            {t('Outbound Event Triggers', 'আউটবাউন্ড ইভেন্ট ট্রিগারসমূহ')}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              {
                key: 'orderCreated' as const,
                event: 'order.created',
                title: t('New Order', 'নতুন অর্ডার'),
                desc: t('Fires when checkout succeeds', 'চেকআউট সফল হলে ট্রিগার হয়')
              },
              {
                key: 'orderStatusUpdated' as const,
                event: 'order.status_updated',
                title: t('Order Status', 'অর্ডার স্ট্যাটাস'),
                desc: t('Fires on status change', 'স্ট্যাটাস বদলালে ট্রিগার হয়')
              },
              {
                key: 'chatMessage' as const,
                event: 'chat.message',
                title: t('Customer Chat', 'কাস্টমার চ্যাট'),
                desc: t('Fires on customer message', 'কাস্টমার মেসেজ দিলে ট্রিগার হয়')
              },
              {
                key: 'returnCreated' as const,
                event: 'return.created',
                title: t('Return Request', 'রিটার্ন রিকোয়েস্ট'),
                desc: t('Fires on return request', 'রিটার্ন সাবমিট হলে ট্রিগার হয়')
              }
            ].map((item) => {
              const active = config.events[item.key];
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => toggleEvent(item.key)}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-brand-orange/10 border-brand-orange/45 text-white'
                      : 'bg-[#0d0d12] border-white/10 text-white/50 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-black uppercase">{item.title}</span>
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        active ? 'bg-emerald-400' : 'bg-white/20'
                      }`}
                    />
                  </div>
                  <div className="text-[10px] font-mono text-brand-orange mt-1">{item.event}</div>
                  <div className="text-[11px] text-white/45 mt-1">{item.desc}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleSave}
              disabled={isSaving}
              className="px-6 py-3 bg-gradient-to-r from-brand-orange to-amber-500 text-white font-black text-xs uppercase tracking-wider rounded-2xl flex items-center gap-2 shadow-lg shadow-brand-orange/25 cursor-pointer disabled:opacity-50"
            >
              {isSaving ? <RefreshCw size={14} className="animate-spin" /> : <Save size={14} />}
              {t('Save n8n Config', 'n8n কনফিগ সংরক্ষণ')}
            </button>

            <button
              type="button"
              onClick={handleTestPing}
              disabled={isTesting}
              className="px-5 py-3 bg-white/10 hover:bg-white/15 text-white font-bold text-xs uppercase tracking-wider rounded-2xl flex items-center gap-2 border border-white/10 cursor-pointer disabled:opacity-50"
            >
              {isTesting ? <RefreshCw size={14} className="animate-spin" /> : <Send size={14} />}
              {t('Send Test Ping', 'টেস্ট পিং পাঠান')}
            </button>
          </div>

          {testResult && (
            <div
              className={`px-4 py-2 rounded-xl text-xs font-mono flex items-center gap-2 ${
                testResult.ok
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                  : 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
              }`}
            >
              {testResult.ok ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
              <span>{testResult.message}</span>
            </div>
          )}
        </div>
      </div>

      {/* Inbound Webhook Guide + Recent Delivery Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#15151c] border border-white/10 rounded-[28px] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-black text-white uppercase flex items-center gap-2">
              <Webhook size={16} className="text-sky-400" />
              {t('Inbound n8n → Zentro Endpoint', 'ইনবাউন্ড n8n → Zentro এন্ডপয়েন্ট')}
            </h4>
            <button
              type="button"
              onClick={() => copyText(inboundEndpoint, 'Inbound URL')}
              className="text-[11px] font-mono text-sky-300 hover:text-sky-200 flex items-center gap-1 cursor-pointer"
            >
              <Copy size={12} /> {t('Copy URL', 'URL কপি')}
            </button>
          </div>

          <div className="bg-[#0d0d12] border border-white/10 rounded-xl p-3 font-mono text-[11px] text-sky-300 break-all">
            POST {inboundEndpoint}
          </div>

          <p className="text-[11px] text-white/50">
            {t(
              'In an n8n HTTP Request node, pass header X-N8N-Secret with one of these JSON actions:',
              'n8n-এর HTTP Request নোডে X-N8N-Secret হেডারসহ নিচের যেকোনো JSON অ্যাকশন পাঠান:'
            )}
          </p>

          <pre className="bg-[#0d0d12] border border-white/10 rounded-xl p-3 text-[11px] font-mono text-emerald-300 overflow-x-auto">{`{
  "action": "update_order_status",
  "orderId": "ORD-123456",
  "status": "shipped"
}`}</pre>

          <div className="text-[11px] text-white/45 font-mono">
            {t('Supported actions:', 'সমর্থিত অ্যাকশন:')}{' '}
            <span className="text-white/80">update_order_status</span>,{' '}
            <span className="text-white/80">send_notification</span>,{' '}
            <span className="text-white/80">reply_chat</span>
          </div>
        </div>

        <div className="bg-[#15151c] border border-white/10 rounded-[28px] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-black text-white uppercase flex items-center gap-2">
              <Activity size={16} className="text-emerald-400" />
              {t('Recent Webhook Deliveries', 'সাম্প্রতিক ওয়েবহুক লগ')}
            </h4>
            <button
              type="button"
              onClick={loadN8nData}
              disabled={isLoading}
              className="text-[11px] font-mono text-white/60 hover:text-white flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw size={12} className={isLoading ? 'animate-spin' : ''} />
              {t('Refresh', 'রিফ্রেশ')}
            </button>
          </div>

          {logs.length === 0 ? (
            <div className="bg-[#0d0d12] border border-white/5 rounded-2xl p-6 text-center text-xs text-white/40 font-mono">
              {t(
                'No n8n webhook deliveries recorded yet. Send a Test Ping to verify.',
                'এখনো কোনো n8n ডেলিভারি লগ নেই। যাচাই করতে টেস্ট পিং পাঠান।'
              )}
            </div>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {logs.map((log) => (
                <div
                  key={log.id}
                  className="bg-[#0d0d12] border border-white/10 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          log.status === 'delivered' ? 'bg-emerald-400' : 'bg-rose-400'
                        }`}
                      />
                      <span className="font-mono font-bold text-white">{log.event}</span>
                    </div>
                    {log.error && (
                      <div className="text-[10px] font-mono text-rose-300 truncate mt-0.5">
                        {log.error}
                      </div>
                    )}
                  </div>
                  <div className="text-right shrink-0 font-mono text-[10px] text-white/50">
                    <div>
                      {log.statusCode ? `HTTP ${log.statusCode}` : 'ERR'} • {log.latencyMs}ms
                    </div>
                    <div>
                      {new Date(log.timestamp).toLocaleTimeString(
                        language === 'bn' ? 'bn-BD' : 'en-US'
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
