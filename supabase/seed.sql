INSERT INTO public.profiles (slug, full_name_en, full_name_ar, role_en, role_ar, bio_en, bio_ar, github_url, email)
VALUES (
  'owner',
  'Eng. Emadadin Essam Alyanaee',
  'م. عماد الدين عصام اليانعي',
  'Founder & Architect of ASAAS • Senior Systems Architect & AI Engineer',
  'مؤسس ومعماري منصة أساس • مهندس أنظمة أول وذكاء اصطناعي',
  'Transforming complex ideas into intelligent, decisive architectures.',
  'تحويل الأفكار المعقدة والبيانات المؤسسية إلى معماريات ذكية وقرارات حاسمة.',
  'https://github.com/emadadin20',
  'emadadin17@gmail.com'
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.projects (slug, category, title_en, title_ar, short_description_en, short_description_ar, stack, github_url, featured)
VALUES
  ('asaas-platform-ecosystem', 'erp', 'ASAAS Platform Ecosystem', 'منظومة منصة أساس (ASAAS)', 'Next-generation business ERP suite with AI copilot and automated multi-tenant workflows.', 'منظومة ERP مؤسسية من الجيل الجديد مدعومة بمساعد ذكاء اصطناعي وأتمتة متعددة المستأجرين.', ARRAY['Next.js','React','FastAPI','PostgreSQL','Multi-Tenant'], 'https://ai-asaas.com', true),
  ('autonomous-multi-agent-systems', 'ai', 'Autonomous Multi-Agent Systems', 'أنظمة الوكلاء المستقلين', 'Intelligent task delegation, vector knowledge retrieval, and automated document synthesis.', 'توزيع ذكي للمهام واسترجاع معرفي RAG وتنسيق متعدد الوكلاء.', ARRAY['Python','LangGraph','LLM APIs','Vector DB','Redis'], 'https://github.com/emadadin20/emadadin20', true),
  ('high-concurrency-cloud-architecture', 'cloud', 'High-Concurrency Cloud Architecture', 'معمارية السحابة عالية التزامن', 'Scalable event-driven microservices engineered for high throughput and zero data loss.', 'خدمات مصغرة موجهة بالأحداث بأداء عالٍ واستجابة أقل من 15ms.', ARRAY['FastAPI','Node.js','PostgreSQL','Docker','AWS','Redis'], 'https://github.com/emadadin20/emadadin20', true)
ON CONFLICT (slug) DO NOTHING;
