import React, { useState, useEffect } from 'react';
import { Settings, X, Save, RotateCcw, Plus, Trash2, Upload, Image as ImageIcon, Lock, LogIn, Activity } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { Partner, BenefitItem, AboutFeatureCard } from '../types';

interface AdminPanelProps {
  loginModalOpen: boolean;
  onCloseLogin: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ loginModalOpen, onCloseLogin }) => {
  const { content, updateContent, resetContent } = useContent();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // Controls the main panel visibility
  const [activeTab, setActiveTab] = useState<'geral' | 'vitrine' | 'parceiros' | 'mega' | 'beneficios' | 'rodape' | 'scripts'>('geral');
  const [formData, setFormData] = useState(content);

  // Login State
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Sync internal form state when content changes externally (or reset)
  useEffect(() => {
    setFormData(content);
  }, [content]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'exclusivelabs' && password === 'Feirao2026#') {
      setIsAuthenticated(true);
      onCloseLogin();
      setIsOpen(true); // Automatically open panel after login
      setError('');
      setUsername('');
      setPassword('');
    } else {
      setError('Credenciais inválidas.');
    }
  };

  const handleSave = () => {
    updateContent(formData);
    alert('Conteúdo salvo com sucesso!');
  };

  const handleChange = (section: keyof typeof content, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handlePartnerChange = (index: number, field: keyof Partner, value: any) => {
    const newPartners = [...formData.partners];
    newPartners[index] = { ...newPartners[index], [field]: value };
    setFormData(prev => ({ ...prev, partners: newPartners }));
  };
  
  const togglePartnerAutoHighlight = (value: boolean) => {
    setFormData(prev => ({ 
        ...prev, 
        partnersConfig: { 
            ...prev.partnersConfig, 
            autoHighlight: value 
        } 
    }));
  };

  const addPartner = () => {
    const newPartner: Partner = {
      id: Date.now(),
      name: "Nova Loja",
      location: "Cidade, UF",
      image: "https://picsum.photos/400/300",
      stockCount: 0,
      websiteUrl: "#",
      whatsappUrl: "#"
    };
    setFormData(prev => ({ ...prev, partners: [...prev.partners, newPartner] }));
  };

  const removePartner = (index: number) => {
    const newPartners = formData.partners.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, partners: newPartners }));
  };
  
  const handleBenefitChange = (index: number, field: keyof BenefitItem, value: any) => {
    const newItems = [...formData.benefits.items];
    newItems[index] = { ...newItems[index], [field]: value };
    setFormData(prev => ({
        ...prev,
        benefits: {
            ...prev.benefits,
            items: newItems
        }
    }));
  };

  const handleAboutCardChange = (index: number, field: keyof AboutFeatureCard, value: any) => {
    const newCards = [...(formData.about.featureCards || [])];
    newCards[index] = { ...newCards[index], [field]: value };
    setFormData(prev => ({
        ...prev,
        about: {
            ...prev.about,
            featureCards: newCards
        }
    }));
  };
  
  const handleScriptChange = (field: string, value: string) => {
      setFormData(prev => ({
          ...prev,
          scripts: {
              ...(prev.scripts || { facebookPixel: '', gtmHead: '', gtmBody: '', googleAnalytics: '' }),
              [field]: value
          }
      }));
  };

  // 1. If NOT authenticated:
  if (!isAuthenticated) {
    // Only show login modal if triggered from Footer
    if (!loginModalOpen) return null;

    return (
      <div className="fixed inset-0 z-[10000] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
          <div className="bg-brand-red p-6 text-center">
            <div className="mx-auto bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mb-3">
              <Lock size={32} className="text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white">Acesso Restrito</h2>
            <p className="text-white/80 text-sm">Configuração do Backend</p>
          </div>
          
          <form onSubmit={handleLogin} className="p-8 space-y-4">
            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded text-sm text-center border border-red-100">
                {error}
              </div>
            )}
            
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Usuário</label>
              <input 
                type="text" 
                className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-brand-red"
                value={username}
                onChange={e => setUsername(e.target.value)}
                autoFocus
              />
            </div>
            
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Senha</label>
              <input 
                type="password" 
                className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-brand-red"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button 
                type="button" 
                onClick={() => { onCloseLogin(); setError(''); }}
                className="flex-1 py-3 text-gray-500 font-bold hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancelar
              </button>
              <button 
                type="submit" 
                className="flex-1 py-3 bg-brand-red text-white font-bold rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
              >
                <LogIn size={18} /> Entrar
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // 2. If Authenticated but Panel is closed: Show Floating Button
  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 z-[9999] bg-gray-900 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform"
        title="Editar Site"
      >
        <Settings size={24} />
      </button>
    );
  }

  // 3. If Authenticated and Panel is Open: Show Panel
  return (
    <div className="fixed inset-0 z-[9999] bg-black/50 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="bg-gray-900 text-white p-4 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2">
             <Settings size={20} /> 
             <div>
                <h2 className="text-xl font-bold leading-none">Painel Administrativo</h2>
                <span className="text-xs text-gray-400">Logado como: exclusivelabs</span>
             </div>
          </div>
          <div className="flex gap-2">
            <button 
                onClick={() => { setIsAuthenticated(false); setIsOpen(false); }}
                className="hover:bg-gray-700 px-3 py-1 rounded text-xs font-bold uppercase tracking-wider"
            >
                Sair
            </button>
            <button onClick={() => setIsOpen(false)} className="hover:bg-gray-700 p-2 rounded">
                <X size={24} />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto bg-gray-100 border-b p-2 gap-2 shrink-0">
          {[
            { id: 'geral', label: 'Menu Principal' },
            { id: 'vitrine', label: 'Vitrine (Vídeo)' },
            { id: 'parceiros', label: 'Parceiros' },
            { id: 'mega', label: 'Mega Feirão' },
            { id: 'beneficios', label: 'Carros e Motos' },
            { id: 'rodape', label: 'Rodapé' },
            { id: 'scripts', label: 'Trackeamento' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-colors ${
                activeTab === tab.id ? 'bg-brand-red text-white' : 'bg-white text-gray-600 hover:bg-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          
          {activeTab === 'geral' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold border-b pb-2">Menu Principal</h3>
              <div className="bg-gray-50 p-4 rounded border">
                <h4 className="font-bold text-xs text-gray-500 uppercase mb-2">Logo do Site</h4>
                <ImageUploader 
                  currentImage={formData.header.logoImage} 
                  onImageChange={v => handleChange('header', 'logoImage', v)} 
                  placeholder="Carregar Logo"
                />
                {!formData.header.logoImage && (
                  <p className="text-xs text-gray-500 mt-2">Nenhuma logo carregada. Usando texto padrão.</p>
                )}
              </div>
              
              <Input label="Título Logo (se sem imagem)" value={formData.header.logoTitle} onChange={v => handleChange('header', 'logoTitle', v)} />
              <Input label="Subtítulo Logo (se sem imagem)" value={formData.header.logoSubtitle} onChange={v => handleChange('header', 'logoSubtitle', v)} />
              
              <div className="grid grid-cols-2 gap-4">
                <Input label="Link 1" value={formData.header.navLink1} onChange={v => handleChange('header', 'navLink1', v)} />
                <Input label="Link 2" value={formData.header.navLink2} onChange={v => handleChange('header', 'navLink2', v)} />
                <Input label="Link 3" value={formData.header.navLink3} onChange={v => handleChange('header', 'navLink3', v)} />
              </div>

              <div className="border-t pt-4 mt-2">
                 <h4 className="font-bold text-sm mb-3">Botões de Ação (CTA)</h4>
                 <div className="grid grid-cols-2 gap-4">
                    <Input label="Texto Botão (Ex: Fale Conosco)" value={formData.header.btnLojista} onChange={v => handleChange('header', 'btnLojista', v)} />
                    <Input label="Link Botão (URL)" value={formData.header.btnLojistaUrl} onChange={v => handleChange('header', 'btnLojistaUrl', v)} />
                    <div className="col-span-2">
                        <Input label="Link do WhatsApp (Header)" value={formData.header.headerWhatsapp} onChange={v => handleChange('header', 'headerWhatsapp', v)} />
                        <p className="text-xs text-gray-500 mt-1">Deixe vazio para esconder o botão do WhatsApp.</p>
                    </div>
                 </div>
              </div>
            </div>
          )}

          {activeTab === 'vitrine' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold border-b pb-2">Sua Maior Vitrine</h3>
              
              <div className="bg-gray-50 p-4 rounded border mb-4">
                <h4 className="font-bold text-xs text-gray-500 uppercase mb-2">Imagem de Fundo</h4>
                <ImageUploader 
                  currentImage={formData.hero.backgroundImage} 
                  onImageChange={v => handleChange('hero', 'backgroundImage', v)} 
                  placeholder="Carregar Background"
                />
              </div>

              <TextArea label="Título Principal (Use <br/> para quebra)" value={formData.hero.title} onChange={v => handleChange('hero', 'title', v)} />
              <TextArea label="Subtítulo" value={formData.hero.subtitle} onChange={v => handleChange('hero', 'subtitle', v)} />
              
              <div className="bg-blue-50 p-4 rounded border border-blue-100">
                <Input 
                    label="Link ou ID do YouTube" 
                    value={formData.hero.videoId} 
                    onChange={v => handleChange('hero', 'videoId', v)} 
                />
                <p className="text-xs text-blue-600 mt-1">
                    Ex: https://www.youtube.com/watch?v=LXb3EKWsInQ ou apenas LXb3EKWsInQ
                </p>
              </div>

              <Input label="Texto do Botão CTA" value={formData.hero.ctaText} onChange={v => handleChange('hero', 'ctaText', v)} />
              <Input label="Subtexto do Botão" value={formData.hero.ctaSubtext} onChange={v => handleChange('hero', 'ctaSubtext', v)} />
            </div>
          )}

          {activeTab === 'parceiros' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b pb-2">
                <h3 className="text-lg font-bold">Nossas Lojas Parceiras</h3>
                <button onClick={addPartner} className="flex items-center gap-1 text-sm bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700">
                  <Plus size={16} /> Adicionar Loja
                </button>
              </div>

              <div className="bg-yellow-50 p-4 rounded border border-yellow-200 flex items-center justify-between">
                <div>
                    <h4 className="text-sm font-bold text-yellow-800">Destaque Automático (Random 60%)</h4>
                    <p className="text-xs text-yellow-700">Se ativo, ignora o destaque manual e escolhe aleatoriamente.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                        type="checkbox" 
                        className="sr-only peer" 
                        checked={formData.partnersConfig?.autoHighlight ?? false}
                        onChange={(e) => togglePartnerAutoHighlight(e.target.checked)}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-yellow-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-yellow-500"></div>
                </label>
              </div>
              
              {formData.partners.map((partner, index) => (
                <div key={partner.id} className="bg-gray-50 p-4 rounded-lg border relative">
                  <button onClick={() => removePartner(index)} className="absolute top-2 right-2 text-red-500 hover:text-red-700">
                    <Trash2 size={18} />
                  </button>
                  <h4 className="font-bold text-gray-400 text-xs uppercase mb-3">Loja #{index + 1}</h4>
                  
                  <div className="mb-4">
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Imagem da Loja</label>
                    <ImageUploader 
                      currentImage={partner.image} 
                      onImageChange={v => handlePartnerChange(index, 'image', v)} 
                    />
                    <div className="mt-2 text-xs text-gray-500 flex items-center gap-1">
                       <span>Ou URL:</span>
                       <input 
                         className="flex-1 border rounded px-1"
                         value={partner.image}
                         onChange={(e) => handlePartnerChange(index, 'image', e.target.value)}
                       />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <Input label="Nome da Loja" value={partner.name} onChange={v => handlePartnerChange(index, 'name', v)} />
                    <Input label="Localização" value={partner.location} onChange={v => handlePartnerChange(index, 'location', v)} />
                    <Input type="number" label="Estoque" value={partner.stockCount} onChange={v => handlePartnerChange(index, 'stockCount', v)} />
                    <Input label="Link Site" value={partner.websiteUrl} onChange={v => handlePartnerChange(index, 'websiteUrl', v)} />
                    <Input label="Link WhatsApp" value={partner.whatsappUrl} onChange={v => handlePartnerChange(index, 'whatsappUrl', v)} />
                    <div className="flex items-center gap-2 mt-4">
                        <input 
                            type="checkbox" 
                            checked={partner.featured} 
                            onChange={e => handlePartnerChange(index, 'featured', e.target.checked)}
                            disabled={formData.partnersConfig?.autoHighlight}
                        />
                        <span className={`text-sm font-medium ${formData.partnersConfig?.autoHighlight ? 'text-gray-400' : ''}`}>Loja em Destaque?</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'mega' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold border-b pb-2">Bloco: Mega Feirão</h3>
              
              <div className="bg-gray-50 p-4 rounded border mb-4">
                <h4 className="font-bold text-xs text-gray-500 uppercase mb-2">Imagem do Topo (Logo Evento)</h4>
                <ImageUploader 
                  currentImage={formData.about.topImage} 
                  onImageChange={v => handleChange('about', 'topImage', v)} 
                  placeholder="Carregar Imagem"
                />
                <p className="text-xs text-gray-400 mt-2">Substitui a logo padrão animada.</p>
              </div>

              <Input label="Título Principal" value={formData.about.mainTitle} onChange={v => handleChange('about', 'mainTitle', v)} />
              <TextArea label="Manchete" value={formData.about.heading} onChange={v => handleChange('about', 'heading', v)} />
              <TextArea label="Parágrafo 1" value={formData.about.descriptionP1} onChange={v => handleChange('about', 'descriptionP1', v)} rows={5} />
              <TextArea label="Parágrafo 2" value={formData.about.descriptionP2} onChange={v => handleChange('about', 'descriptionP2', v)} rows={3} />

              <h4 className="font-bold text-sm text-gray-900 uppercase mt-6 border-t pt-4">Cards de Destaque (4 Cards)</h4>
              {formData.about.featureCards?.map((card, index) => (
                  <div key={index} className="bg-blue-50 p-4 rounded border border-blue-100 mt-2">
                     <h5 className="text-xs font-bold text-blue-800 mb-2">Card {index + 1}</h5>
                     <div className="space-y-3">
                        <Input label="Título" value={card.title} onChange={v => handleAboutCardChange(index, 'title', v)} />
                        <Input label="Subtítulo" value={card.subtitle} onChange={v => handleAboutCardChange(index, 'subtitle', v)} />
                        
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Imagem do Card</label>
                          <ImageUploader 
                            currentImage={card.image} 
                            onImageChange={v => handleAboutCardChange(index, 'image', v)} 
                          />
                        </div>

                        <Input label="Link de Destino" value={card.linkUrl} onChange={v => handleAboutCardChange(index, 'linkUrl', v)} />
                        
                        <div className="flex items-center gap-2">
                            <input 
                                type="checkbox" 
                                checked={card.badge} 
                                onChange={e => handleAboutCardChange(index, 'badge', e.target.checked)}
                            />
                            <span className="text-xs font-medium">Exibir ícone de "Like" (Badge)?</span>
                        </div>
                     </div>
                  </div>
              ))}
            </div>
          )}

          {activeTab === 'beneficios' && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold border-b pb-2">Bloco: Carros e Motos (Benefícios)</h3>
              <div className="space-y-4 mb-6">
                <Input label="Texto do Banner Vermelho" value={formData.benefits.bannerText} onChange={v => handleChange('benefits', 'bannerText', v)} />
                <Input label="Link do Banner (Clique aqui)" value={formData.benefits.bannerLink || ''} onChange={v => handleChange('benefits', 'bannerLink', v)} />
                <TextArea label="Título da Seção" value={formData.benefits.mainTitle} onChange={v => handleChange('benefits', 'mainTitle', v)} />
                <Input label="Subtítulo" value={formData.benefits.subTitle} onChange={v => handleChange('benefits', 'subTitle', v)} />
                <Input label="URL Imagem Destaque (Carro)" value={formData.benefits.mainImage} onChange={v => handleChange('benefits', 'mainImage', v)} />
              </div>
              
              <h4 className="font-bold text-sm text-gray-500 uppercase">Cards de Benefícios</h4>
              {formData.benefits.items.map((item, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded border">
                      <div className="grid grid-cols-1 gap-3">
                          <Input label={`Título Card ${index+1}`} value={item.title} onChange={v => handleBenefitChange(index, 'title', v)} />
                          <Input label="Descrição (HTML permitido)" value={item.description} onChange={v => handleBenefitChange(index, 'description', v)} />
                          
                          <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Imagem do Card</label>
                            <ImageUploader 
                                currentImage={item.image} 
                                onImageChange={v => handleBenefitChange(index, 'image', v)} 
                                placeholder="Carregar Imagem"
                            />
                          </div>
                          
                          <Input label="Tag (Opcional)" value={item.tag || ''} onChange={v => handleBenefitChange(index, 'tag', v)} />
                          <Input label="Link do Botão (URL)" value={item.linkUrl || ''} onChange={v => handleBenefitChange(index, 'linkUrl', v)} />
                      </div>
                  </div>
              ))}
            </div>
          )}

          {activeTab === 'rodape' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold border-b pb-2">Rodapé</h3>
              
              <div className="bg-gray-50 p-4 rounded border mb-4">
                <h4 className="font-bold text-xs text-gray-500 uppercase mb-2">Imagem Esquerda (Logo/Sticker)</h4>
                <ImageUploader 
                  currentImage={formData.footer.leftImage} 
                  onImageChange={v => handleChange('footer', 'leftImage', v)} 
                  placeholder="Carregar Imagem"
                />
                <p className="text-xs text-gray-400 mt-2">Substitui o adesivo "Limpa Pátio" e os carros.</p>
              </div>

              <Input label="Email de Contato" value={formData.footer.contactEmail} onChange={v => handleChange('footer', 'contactEmail', v)} />
              <Input label="Telefone" value={formData.footer.contactPhone} onChange={v => handleChange('footer', 'contactPhone', v)} />
              <Input label="Texto Copyright" value={formData.footer.copyrightText} onChange={v => handleChange('footer', 'copyrightText', v)} />
              <Input label="Texto Desenvolvedor" value={formData.footer.developerText} onChange={v => handleChange('footer', 'developerText', v)} />
            </div>
          )}
          
          {activeTab === 'scripts' && (
            <div className="space-y-6">
                <h3 className="text-lg font-bold border-b pb-2 flex items-center gap-2">
                    <Activity size={20} className="text-brand-red" />
                    Trackeamento e Scripts
                </h3>
                
                <div className="bg-yellow-50 border border-yellow-200 p-4 rounded text-sm text-yellow-800 mb-4">
                    <strong>Atenção:</strong> Cole aqui os scripts fornecidos pelo Facebook e Google. Certifique-se de colar o código completo, incluindo as tags <code>&lt;script&gt;</code> e <code>&lt;noscript&gt;</code>.
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 uppercase mb-2">1. Facebook Pixel (Meta)</label>
                        <p className="text-xs text-gray-500 mb-2">Insira o código completo do Pixel. Ele será injetado no <code>&lt;head&gt;</code>.</p>
                        <TextArea 
                            label="Código do Pixel" 
                            value={formData.scripts?.facebookPixel || ''} 
                            onChange={(v: string) => handleScriptChange('facebookPixel', v)} 
                            rows={6}
                        />
                    </div>

                    <div className="border-t pt-4">
                        <label className="block text-sm font-bold text-gray-700 uppercase mb-2">2. Google Analytics (GA4)</label>
                        <p className="text-xs text-gray-500 mb-2">Insira o código completo (Global Site Tag) do Analytics. Ele será injetado no <code>&lt;head&gt;</code>.</p>
                        <TextArea 
                            label="Código do GA4" 
                            value={formData.scripts?.googleAnalytics || ''} 
                            onChange={(v: string) => handleScriptChange('googleAnalytics', v)} 
                            rows={6}
                        />
                    </div>

                    <div className="border-t pt-4">
                        <label className="block text-sm font-bold text-gray-700 uppercase mb-2">3. Google Tag Manager (GTM) - Parte 1</label>
                        <p className="text-xs text-gray-500 mb-2">Código para o <code>&lt;head&gt;</code>.</p>
                        <TextArea 
                            label="GTM Head Script" 
                            value={formData.scripts?.gtmHead || ''} 
                            onChange={(v: string) => handleScriptChange('gtmHead', v)} 
                            rows={6}
                        />
                    </div>

                    <div className="border-t pt-4">
                        <label className="block text-sm font-bold text-gray-700 uppercase mb-2">4. Google Tag Manager (GTM) - Parte 2</label>
                        <p className="text-xs text-gray-500 mb-2">Código <code>&lt;noscript&gt;</code> para o início do <code>&lt;body&gt;</code>.</p>
                        <TextArea 
                            label="GTM Body Script" 
                            value={formData.scripts?.gtmBody || ''} 
                            onChange={(v: string) => handleScriptChange('gtmBody', v)} 
                            rows={4}
                        />
                    </div>
                </div>
            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="bg-gray-100 p-4 border-t flex justify-between items-center shrink-0">
          <button 
            onClick={() => {
                if(window.confirm('Tem certeza? Isso irá restaurar o conteúdo original.')) {
                    resetContent();
                    alert('Conteúdo restaurado!');
                }
            }}
            className="flex items-center gap-2 text-red-600 font-bold hover:bg-red-50 px-4 py-2 rounded"
          >
            <RotateCcw size={18} /> Restaurar Padrões
          </button>
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 bg-brand-red text-white font-bold px-6 py-2 rounded hover:bg-red-700 shadow-lg"
          >
            <Save size={18} /> Salvar Alterações
          </button>
        </div>

      </div>
    </div>
  );
};

// --- Helper Components ---

const Input = ({ label, value, onChange, type = "text" }: any) => (
  <div>
    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">{label}</label>
    <input 
      type={type}
      className="w-full border rounded p-2 text-sm focus:border-brand-red focus:ring-1 focus:ring-brand-red outline-none"
      value={value}
      onChange={e => onChange(e.target.value)}
    />
  </div>
);

const TextArea = ({ label, value, onChange, rows = 2 }: any) => (
  <div>
    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">{label}</label>
    <textarea 
      rows={rows}
      className="w-full border rounded p-2 text-sm focus:border-brand-red focus:ring-1 focus:ring-brand-red outline-none font-mono text-xs"
      value={value}
      onChange={e => onChange(e.target.value)}
    />
  </div>
);

// New Image Uploader Component
const ImageUploader = ({ currentImage, onImageChange, placeholder = "Carregar Imagem" }: any) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check size (limit to ~2MB to prevent localStorage issues)
      if (file.size > 2 * 1024 * 1024) {
        alert("A imagem é muito grande. Por favor, use uma imagem menor que 2MB.");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        onImageChange(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex items-center gap-4">
      {/* Preview */}
      <div className="w-16 h-16 bg-gray-200 rounded border flex items-center justify-center overflow-hidden shrink-0">
        {currentImage ? (
          <img src={currentImage} alt="Preview" className="w-full h-full object-cover" />
        ) : (
          <ImageIcon className="text-gray-400" />
        )}
      </div>
      
      {/* Actions */}
      <div className="flex-grow">
        <label className="cursor-pointer bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded text-sm font-medium hover:bg-gray-50 flex items-center w-fit gap-2">
          <Upload size={14} />
          {placeholder}
          <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
        </label>
        {currentImage && (
          <button 
            onClick={() => onImageChange('')}
            className="text-xs text-red-500 hover:underline mt-1 ml-1"
          >
            Remover imagem
          </button>
        )}
      </div>
    </div>
  );
};