import React, { useRef, useState } from 'react';
import {
  Download,
  Plus,
  RotateCcw,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import { UI_COPY } from '../data/translations';
import {
  Article,
  ClientBrand,
  Inquiry,
  Language,
  Project,
  ProjectCategory,
  StudioData,
} from '../types';

interface CmsViewProps {
  lang: Language;
  data: StudioData;
  onUpdate: (next: StudioData) => void;
  onReset: () => void;
}

type CmsTab = 'projects' | 'articles' | 'clients' | 'inquiries';

export function CmsView({ lang, data, onUpdate, onReset }: CmsViewProps) {
  const copy = UI_COPY[lang].cms;
  const [tab, setTab] = useState<CmsTab>('projects');
  const [notice, setNotice] = useState<string>('');
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Quick-add forms
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [newClientName, setNewClientName] = useState('');
  const [newClientSectorVi, setNewClientSectorVi] = useState('');
  const [newClientSectorEn, setNewClientSectorEn] = useState('');

  const flashNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(''), 3000);
  };

  /* Projects CRUD */
  const handleToggleFeatured = (id: string) => {
    onUpdate({
      ...data,
      projects: data.projects.map((p) =>
        p.id === id ? { ...p, featured: !p.featured } : p
      ),
    });
  };

  const handleDeleteProject = (id: string) => {
    onUpdate({
      ...data,
      projects: data.projects.filter((p) => p.id !== id),
    });
    flashNotice(lang === 'vi' ? 'Đã xóa dự án.' : 'Project removed.');
  };

  const startNewProject = () => {
    const nextIdx = String(data.projects.length + 1).padStart(2, '0');
    setEditingProject({
      id: `proj-${Date.now()}`,
      slug: `project-${Date.now()}`,
      index: nextIdx,
      title: { vi: '', en: '' },
      client: '',
      year: new Date().getFullYear().toString(),
      location: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City' },
      category: 'branding',
      disciplines: [{ vi: 'Nhận diện thương hiệu', en: 'Brand Identity' }],
      summary: { vi: '', en: '' },
      challenge: { vi: '', en: '' },
      approach: { vi: '', en: '' },
      outcome: { vi: '', en: '' },
      imageUrl: '',
      plateVariant: 'minimal-horizon',
      platePalette: { bg: '#22211F', fg: '#F3EFE7', accent: '#8F3424' },
      featured: false,
      aspect: 'landscape',
    });
  };

  const saveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject || !editingProject.title.vi.trim()) return;
    const exists = data.projects.some((p) => p.id === editingProject.id);
    const normalized: Project = {
      ...editingProject,
      slug:
        editingProject.slug.trim() ||
        editingProject.title.en
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '') ||
        editingProject.id,
      title: {
        vi: editingProject.title.vi.trim(),
        en: editingProject.title.en.trim() || editingProject.title.vi.trim(),
      },
      summary: {
        vi: editingProject.summary.vi.trim(),
        en: editingProject.summary.en.trim() || editingProject.summary.vi.trim(),
      },
    };
    onUpdate({
      ...data,
      projects: exists
        ? data.projects.map((p) => (p.id === normalized.id ? normalized : p))
        : [normalized, ...data.projects],
    });
    setEditingProject(null);
    flashNotice(lang === 'vi' ? 'Đã lưu dự án.' : 'Project saved.');
  };

  /* Articles CRUD */
  const handleTogglePublished = (id: string) => {
    onUpdate({
      ...data,
      articles: data.articles.map((a) =>
        a.id === id ? { ...a, published: !a.published } : a
      ),
    });
  };

  const handleDeleteArticle = (id: string) => {
    onUpdate({
      ...data,
      articles: data.articles.filter((a) => a.id !== id),
    });
    flashNotice(lang === 'vi' ? 'Đã xóa bài viết.' : 'Article deleted.');
  };

  const startNewArticle = () => {
    const today = new Date().toISOString().slice(0, 10);
    setEditingArticle({
      id: `art-${Date.now()}`,
      slug: `article-${Date.now()}`,
      date: today,
      displayDate: { vi: today, en: today },
      category: { vi: 'Tin tức xưởng', en: 'Studio News' },
      readTime: { vi: '4 phút đọc', en: '4 min read' },
      title: { vi: '', en: '' },
      excerpt: { vi: '', en: '' },
      content: { vi: [''], en: [''] },
      plateVariant: 'minimal-horizon',
      published: true,
    });
  };

  const saveArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingArticle || !editingArticle.title.vi.trim()) return;
    const exists = data.articles.some((a) => a.id === editingArticle.id);
    const normalized: Article = {
      ...editingArticle,
      title: {
        vi: editingArticle.title.vi.trim(),
        en: editingArticle.title.en.trim() || editingArticle.title.vi.trim(),
      },
      excerpt: {
        vi: editingArticle.excerpt.vi.trim(),
        en: editingArticle.excerpt.en.trim() || editingArticle.excerpt.vi.trim(),
      },
    };
    onUpdate({
      ...data,
      articles: exists
        ? data.articles.map((a) => (a.id === normalized.id ? normalized : a))
        : [normalized, ...data.articles],
    });
    setEditingArticle(null);
    flashNotice(lang === 'vi' ? 'Đã lưu bài viết.' : 'Article saved.');
  };

  /* Clients CRUD */
  const handleAddClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClientName.trim()) return;
    const next: ClientBrand = {
      id: `c-${Date.now()}`,
      name: newClientName.trim(),
      sector: {
        vi: newClientSectorVi.trim() || 'Đối tác',
        en: newClientSectorEn.trim() || newClientSectorVi.trim() || 'Partner',
      },
      style: 'sans',
    };
    onUpdate({ ...data, clients: [...data.clients, next] });
    setNewClientName('');
    setNewClientSectorVi('');
    setNewClientSectorEn('');
    flashNotice(lang === 'vi' ? 'Đã thêm đối tác.' : 'Client added.');
  };

  const handleDeleteClient = (id: string) => {
    onUpdate({ ...data, clients: data.clients.filter((c) => c.id !== id) });
  };

  /* Inquiries CRUD */
  const handleInquiryStatus = (id: string, status: Inquiry['status']) => {
    onUpdate({
      ...data,
      inquiries: data.inquiries.map((inq) =>
        inq.id === id ? { ...inq, status } : inq
      ),
    });
  };

  const handleDeleteInquiry = (id: string) => {
    onUpdate({
      ...data,
      inquiries: data.inquiries.filter((inq) => inq.id !== id),
    });
  };

  /* Export / Import JSON */
  const handleExport = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `docmac-cms-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as StudioData;
        if (
          Array.isArray(parsed.projects) &&
          Array.isArray(parsed.articles) &&
          Array.isArray(parsed.clients)
        ) {
          onUpdate({
            version: data.version,
            projects: parsed.projects,
            articles: parsed.articles,
            clients: parsed.clients,
            inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
          });
          flashNotice(lang === 'vi' ? 'Đã nhập dữ liệu JSON thành công.' : 'JSON data imported.');
        } else {
          flashNotice(lang === 'vi' ? 'Tệp JSON không hợp lệ.' : 'Invalid JSON format.');
        }
      } catch {
        flashNotice(lang === 'vi' ? 'Không thể đọc tệp JSON.' : 'Unable to parse JSON.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="pt-32 pb-24 md:pt-40 md:pb-32 min-h-screen">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Header */}
        <div className="flex flex-col gap-6 border-b border-[#141413]/12 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-[12px] tracking-[0.14em] text-[#5C5953]">
              {copy.kicker}
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-normal text-[#141413]">
              {copy.title}
            </h1>
            <p className="mt-3 max-w-2xl text-[14px] leading-[1.6] text-[#5C5953]">
              {copy.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-2 border border-[#141413]/20 px-4 py-2.5 text-[12px] font-medium text-[#141413] hover:bg-[#141413] hover:text-[#F7F6F3] transition-colors"
            >
              <Download size={14} />
              <span>{copy.exportJson}</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 border border-[#141413]/20 px-4 py-2.5 text-[12px] font-medium text-[#141413] hover:bg-[#141413] hover:text-[#F7F6F3] transition-colors"
            >
              <Upload size={14} />
              <span>{copy.importJson}</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImport}
              className="hidden"
            />
            {confirmResetOpen ? (
              <div className="flex items-center gap-2 bg-[#EFECE6] px-3 py-1.5 text-[12px]">
                <span className="text-[#141413]">{lang === 'vi' ? 'Xác nhận?' : 'Confirm?'}</span>
                <button
                  type="button"
                  onClick={() => {
                    onReset();
                    setConfirmResetOpen(false);
                    flashNotice(lang === 'vi' ? 'Đã khôi phục dữ liệu mẫu.' : 'Seed data restored.');
                  }}
                  className="font-semibold text-[#8F3424]"
                >
                  OK
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmResetOpen(false)}
                  className="text-[#5C5953]"
                >
                  {copy.cancel}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmResetOpen(true)}
                className="inline-flex items-center gap-2 border border-[#141413]/20 px-4 py-2.5 text-[12px] font-medium text-[#5C5953] hover:text-[#8F3424] hover:border-[#8F3424] transition-colors"
              >
                <RotateCcw size={14} />
                <span>{copy.resetData}</span>
              </button>
            )}
          </div>
        </div>

        {notice && (
          <div className="mt-6 border border-[#141413]/15 bg-[#EFECE6] px-4 py-3 text-[13px] text-[#141413]">
            {notice}
          </div>
        )}

        {/* Tab Bar */}
        <div className="mt-8 flex flex-wrap items-center gap-1 bg-[#EFECE6] p-1 w-fit">
          {(['projects', 'articles', 'clients', 'inquiries'] as CmsTab[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`whitespace-nowrap px-4 py-2 text-[12px] font-medium transition-colors ${
                tab === t
                  ? 'bg-[#141413] text-[#F7F6F3]'
                  : 'text-[#5C5953] hover:text-[#141413]'
              }`}
            >
              {copy.tabs[t]}{' '}
              <span className="font-mono opacity-70 tabular-nums">
                ({data[t].length})
              </span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="mt-10">
          {/* PROJECTS TAB */}
          {tab === 'projects' && (
            <div className="space-y-8">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={startNewProject}
                  className="inline-flex items-center gap-2 bg-[#141413] px-5 py-2.5 text-[12px] font-medium text-[#F7F6F3] hover:bg-[#8F3424] transition-colors"
                >
                  <Plus size={14} />
                  <span>{copy.addProject}</span>
                </button>
              </div>

              {editingProject && (
                <form
                  onSubmit={saveProject}
                  className="border border-[#141413]/15 bg-white p-6 md:p-8 space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <input
                      required
                      placeholder={lang === 'vi' ? 'Tên dự án (VI) *' : 'Project Title (VI) *'}
                      value={editingProject.title.vi}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          title: { ...editingProject.title, vi: e.target.value },
                        })
                      }
                      className="border-b border-[#141413]/25 py-2 text-[14px] focus:border-[#141413] focus:outline-none"
                    />
                    <input
                      placeholder="Project Title (EN)"
                      value={editingProject.title.en}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          title: { ...editingProject.title, en: e.target.value },
                        })
                      }
                      className="border-b border-[#141413]/25 py-2 text-[14px] focus:border-[#141413] focus:outline-none"
                    />
                    <input
                      placeholder={lang === 'vi' ? 'Khách hàng' : 'Client'}
                      value={editingProject.client}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, client: e.target.value })
                      }
                      className="border-b border-[#141413]/25 py-2 text-[14px] focus:border-[#141413] focus:outline-none"
                    />
                    <div className="flex gap-4">
                      <select
                        value={editingProject.category}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            category: e.target.value as ProjectCategory,
                          })
                        }
                        className="flex-1 border-b border-[#141413]/25 bg-white py-2 text-[14px] focus:outline-none"
                      >
                        <option value="branding">Branding</option>
                        <option value="packaging">Packaging</option>
                        <option value="interior">Interior</option>
                        <option value="illustration">Illustration</option>
                      </select>
                      <input
                        placeholder="Year"
                        value={editingProject.year}
                        onChange={(e) =>
                          setEditingProject({ ...editingProject, year: e.target.value })
                        }
                        className="w-24 border-b border-[#141413]/25 py-2 font-mono text-[14px] focus:outline-none"
                      />
                    </div>
                  </div>
                  <input
                    placeholder={lang === 'vi' ? 'Tóm tắt ngắn (VI)' : 'Short summary (VI)'}
                    value={editingProject.summary.vi}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        summary: { ...editingProject.summary, vi: e.target.value },
                      })
                    }
                    className="w-full border-b border-[#141413]/25 py-2 text-[14px] focus:outline-none"
                  />
                  <input
                    placeholder={lang === 'vi' ? 'URL hình ảnh (tùy chọn)' : 'Image URL (optional)'}
                    value={editingProject.imageUrl}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, imageUrl: e.target.value })
                    }
                    className="w-full border-b border-[#141413]/25 py-2 text-[14px] focus:outline-none"
                  />
                  <div className="flex items-center gap-4 pt-2">
                    <button
                      type="submit"
                      className="bg-[#141413] px-5 py-2.5 text-[12px] font-medium text-[#F7F6F3]"
                    >
                      {copy.save}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingProject(null)}
                      className="text-[12px] text-[#5C5953]"
                    >
                      {copy.cancel}
                    </button>
                  </div>
                </form>
              )}

              <div className="border-t border-[#141413]/12 overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-[14px]">
                  <tbody className="divide-y divide-[#141413]/10">
                    {data.projects.map((p) => (
                      <tr key={p.id} className="hover:bg-[#EFECE6]/45">
                        <td className="py-4 pr-4 font-mono text-[12px] text-[#8F3424] tabular-nums w-10">
                          {p.index}
                        </td>
                        <td className="py-4 pr-4 font-medium text-[#141413]">
                          {p.title[lang]}
                        </td>
                        <td className="py-4 pr-4 text-[#5C5953]">{p.client}</td>
                        <td className="py-4 pr-4 font-mono text-[12px] text-[#5C5953] tabular-nums">
                          {p.year}
                        </td>
                        <td className="py-4 pr-4 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => handleToggleFeatured(p.id)}
                            title={copy.featured}
                            className={`mr-3 inline-flex items-center gap-1 text-[12px] ${
                              p.featured ? 'text-[#8F3424] font-medium' : 'text-[#78746C]'
                            }`}
                          >
                            <Star size={13} fill={p.featured ? 'currentColor' : 'none'} />
                            <span>{copy.featured}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingProject(p)}
                            className="mr-3 text-[12px] text-[#141413] hover:text-[#8F3424]"
                          >
                            {copy.edit}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProject(p.id)}
                            aria-label={copy.delete}
                            className="text-[#78746C] hover:text-[#8F3424] align-middle"
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ARTICLES TAB */}
          {tab === 'articles' && (
            <div className="space-y-8">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={startNewArticle}
                  className="inline-flex items-center gap-2 bg-[#141413] px-5 py-2.5 text-[12px] font-medium text-[#F7F6F3] hover:bg-[#8F3424] transition-colors"
                >
                  <Plus size={14} />
                  <span>{copy.addArticle}</span>
                </button>
              </div>

              {editingArticle && (
                <form
                  onSubmit={saveArticle}
                  className="border border-[#141413]/15 bg-white p-6 md:p-8 space-y-5"
                >
                  <input
                    required
                    placeholder={lang === 'vi' ? 'Tiêu đề bài viết (VI) *' : 'Article Title (VI) *'}
                    value={editingArticle.title.vi}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        title: { ...editingArticle.title, vi: e.target.value },
                      })
                    }
                    className="w-full border-b border-[#141413]/25 py-2 text-[14px] focus:outline-none"
                  />
                  <input
                    placeholder="Article Title (EN)"
                    value={editingArticle.title.en}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        title: { ...editingArticle.title, en: e.target.value },
                      })
                    }
                    className="w-full border-b border-[#141413]/25 py-2 text-[14px] focus:outline-none"
                  />
                  <textarea
                    rows={2}
                    placeholder={lang === 'vi' ? 'Tóm tắt (VI)' : 'Excerpt (VI)'}
                    value={editingArticle.excerpt.vi}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        excerpt: { ...editingArticle.excerpt, vi: e.target.value },
                      })
                    }
                    className="w-full border-b border-[#141413]/25 py-2 text-[14px] focus:outline-none"
                  />
                  <textarea
                    rows={3}
                    placeholder={lang === 'vi' ? 'Nội dung chính (VI)' : 'Body paragraph (VI)'}
                    value={editingArticle.content.vi.join('\n\n')}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        content: {
                          vi: e.target.value.split('\n\n').filter(Boolean),
                          en: e.target.value.split('\n\n').filter(Boolean),
                        },
                      })
                    }
                    className="w-full border-b border-[#141413]/25 py-2 text-[14px] focus:outline-none"
                  />
                  <div className="flex items-center gap-4">
                    <button
                      type="submit"
                      className="bg-[#141413] px-5 py-2.5 text-[12px] font-medium text-[#F7F6F3]"
                    >
                      {copy.save}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingArticle(null)}
                      className="text-[12px] text-[#5C5953]"
                    >
                      {copy.cancel}
                    </button>
                  </div>
                </form>
              )}

              <div className="border-t border-[#141413]/12 divide-y divide-[#141413]/10">
                {data.articles.map((a) => (
                  <div
                    key={a.id}
                    className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="font-medium text-[#141413]">{a.title[lang]}</p>
                      <p className="text-[12px] text-[#5C5953] mt-1">
                        {a.displayDate[lang]} · {a.category[lang]}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 whitespace-nowrap text-[12px]">
                      <button
                        type="button"
                        onClick={() => handleTogglePublished(a.id)}
                        className={a.published ? 'text-[#141413] font-medium' : 'text-[#78746C]'}
                      >
                        {a.published ? copy.published : copy.draft}
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingArticle(a)}
                        className="text-[#141413] hover:text-[#8F3424]"
                      >
                        {copy.edit}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteArticle(a.id)}
                        aria-label={copy.delete}
                        className="text-[#78746C] hover:text-[#8F3424]"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CLIENTS TAB */}
          {tab === 'clients' && (
            <div className="space-y-8">
              <form
                onSubmit={handleAddClient}
                className="flex flex-col gap-4 sm:flex-row sm:items-end border border-[#141413]/12 bg-white p-6"
              >
                <input
                  required
                  placeholder={lang === 'vi' ? 'Tên thương hiệu *' : 'Brand name *'}
                  value={newClientName}
                  onChange={(e) => setNewClientName(e.target.value)}
                  className="flex-1 border-b border-[#141413]/25 py-2 text-[14px] focus:outline-none"
                />
                <input
                  placeholder={lang === 'vi' ? 'Lĩnh vực (VI)' : 'Sector (VI)'}
                  value={newClientSectorVi}
                  onChange={(e) => setNewClientSectorVi(e.target.value)}
                  className="flex-1 border-b border-[#141413]/25 py-2 text-[14px] focus:outline-none"
                />
                <input
                  placeholder="Sector (EN)"
                  value={newClientSectorEn}
                  onChange={(e) => setNewClientSectorEn(e.target.value)}
                  className="flex-1 border-b border-[#141413]/25 py-2 text-[14px] focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#141413] px-5 py-2.5 text-[12px] font-medium text-[#F7F6F3] whitespace-nowrap"
                >
                  {copy.addClient}
                </button>
              </form>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                {data.clients.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between border border-[#141413]/12 px-5 py-4"
                  >
                    <div>
                      <p className="font-medium text-[#141413]">{c.name}</p>
                      <p className="text-[12px] text-[#5C5953]">{c.sector[lang]}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteClient(c.id)}
                      aria-label={copy.delete}
                      className="text-[#78746C] hover:text-[#8F3424]"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* INQUIRIES TAB */}
          {tab === 'inquiries' && (
            <div>
              {data.inquiries.length === 0 ? (
                <p className="py-16 text-center text-[15px] text-[#5C5953] border-t border-[#141413]/12">
                  {copy.emptyInquiries}
                </p>
              ) : (
                <div className="border-t border-[#141413]/12 divide-y divide-[#141413]/10">
                  {data.inquiries.map((inq) => (
                    <div key={inq.id} className="py-6 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <p className="font-medium text-[16px] text-[#141413]">
                            {inq.name} {inq.company && `— ${inq.company}`}
                          </p>
                          <p className="text-[13px] text-[#5C5953]">
                            {inq.email} {inq.phone && `· ${inq.phone}`} · {inq.service} · {inq.budget}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <select
                            value={inq.status}
                            onChange={(e) =>
                              handleInquiryStatus(
                                inq.id,
                                e.target.value as Inquiry['status']
                              )
                            }
                            className="border border-[#141413]/20 bg-[#F7F6F3] px-2.5 py-1 text-[12px]"
                          >
                            <option value="new">New</option>
                            <option value="reviewed">Reviewed</option>
                            <option value="replied">Replied</option>
                          </select>
                          <button
                            type="button"
                            onClick={() => handleDeleteInquiry(inq.id)}
                            aria-label={copy.delete}
                            className="text-[#78746C] hover:text-[#8F3424]"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                      {inq.message && (
                        <p className="max-w-3xl text-[14px] leading-[1.65] text-[#2A2825]">
                          {inq.message}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
