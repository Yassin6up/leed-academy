import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/lib/i18n";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, Shield, AlertCircle, Lock } from "lucide-react";

export default function TermsConditions() {
  const { language } = useLanguage();

  const sections = language === "ar" ? [
    {
      icon: FileText,
      title: "1. قبول الشروط",
      content: "باستخدامك لمنصة Leed Academy، فإنك توافق على الالتزام بالشروط والأحكام الواردة في هذه الاتفاقية. إذا لم توافق على هذه الشروط، يرجى عدم استخدام المنصة. نحتفظ بالحق في تعديل هذه الشروط في أي وقت، وسيتم إخطارك بأي تغييرات جوهرية."
    },
    {
      icon: Shield,
      title: "2. الغرض التعليمي",
      content: "توفر منصتنا محتوى تعليميًا حول تداول الأسواق المالية. هذا ليس نصيحة مالية أو استثمارية. التداول ينطوي على مخاطر كبيرة ويجب أن تتداول فقط بالأموال التي يمكنك تحمل خسارتها. نحن لا نضمن أي نتائج مالية من استخدام المواد التعليمية."
    },
    {
      icon: Lock,
      title: "3. مسؤوليات المستخدم",
      content: "أنت مسؤول عن الحفاظ على سرية حسابك وكلمة المرور الخاصة بك. توافق على تحمل المسؤولية عن جميع الأنشطة التي تتم تحت حسابك. يجب عليك إخطارنا فورًا بأي استخدام غير مصرح به لحسابك. لن نكون مسؤولين عن أي خسارة أو ضرر ناتج عن فشلك في الالتزام بهذا الأمان."
    },
    {
      icon: FileText,
      title: "4. الدفع والاسترداد",
      content: "جميع المدفوعات تتم معالجتها بأمان من خلال بوابات دفع موثوقة. الأسعار المعروضة على المنصة تشمل جميع الضرائب المطبقة. نحن نقدم سياسة استرداد الأموال وفقًا لشروطنا المحددة في صفحة سياسة الاسترداد. يجب تقديم طلبات الاسترداد خلال الإطار الزمني المحدد."
    },
    {
      icon: Shield,
      title: "5. الملكية الفكرية",
      content: "جميع المواد التعليمية والفيديوهات والمحتوى والعلامات التجارية على المنصة هي ملكية فكرية حصرية لـ Leed Academy. لا يجوز نسخ أو توزيع أو تعديل أو إعادة نشر أي محتوى دون إذن كتابي صريح منا. أي انتهاك لحقوق الملكية الفكرية سيؤدي إلى إجراءات قانونية."
    },
    {
      icon: AlertCircle,
      title: "6. حدود المسؤولية",
      content: "لا تتحمل Leed Academy المسؤولية عن أي خسائر تداول أو أضرار مالية أو أضرار غير مباشرة ناتجة عن استخدام المواد التعليمية. المحتوى التعليمي يُقدم 'كما هو' دون أي ضمانات. نحن لا نضمن دقة أو اكتمال أو موثوقية أي محتوى على المنصة."
    },
    {
      icon: Lock,
      title: "7. الخصوصية وحماية البيانات",
      content: "نحن ملتزمون بحماية خصوصيتك. نقوم بجمع واستخدام المعلومات الشخصية وفقًا لسياسة الخصوصية الخاصة بنا. لن نشارك معلوماتك الشخصية مع أطراف ثالثة إلا بموافقتك أو عندما يقتضي القانون ذلك."
    },
    {
      icon: FileText,
      title: "8. إنهاء الخدمة",
      content: "نحتفظ بالحق في تعليق أو إنهاء حسابك في أي وقت إذا انتهكت هذه الشروط أو إذا كان سلوكك ضارًا بالمنصة أو مستخدمين آخرين. في حالة الإنهاء، ستفقد الوصول إلى جميع محتويات الدورات والمواد المشتراة."
    },
    {
      icon: Shield,
      title: "9. القانون الساري",
      content: "تخضع هذه الشروط والأحكام لقوانين الدولة التي تعمل فيها Leed Academy. أي نزاعات ناشئة عن هذه الشروط ستتم تسويتها من خلال المحاكم المختصة في نطاقنا القضائي."
    },
    {
      icon: AlertCircle,
      title: "10. الاتصال بنا",
      content: "إذا كان لديك أي أسئلة حول هذه الشروط والأحكام، يرجى الاتصال بنا من خلال صفحة الاتصال أو عبر البريد الإلكتروني الخاص بالدعم."
    }
  ] : [
    {
      icon: FileText,
      title: "1. Acceptance of Terms",
      content: "By accessing and using Leed Academy, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to these terms, please do not use the platform. We reserve the right to modify these terms at any time, and you will be notified of any material changes."
    },
    {
      icon: Shield,
      title: "2. Educational Purpose",
      content: "Our platform provides educational content about financial market trading. This is not financial or investment advice. Trading involves significant risk and you should only trade with money you can afford to lose. We do not guarantee any financial results from using the educational materials."
    },
    {
      icon: Lock,
      title: "3. User Responsibilities",
      content: "You are responsible for maintaining the confidentiality of your account and password. You agree to accept responsibility for all activities that occur under your account. You must notify us immediately of any unauthorized use of your account. We will not be liable for any loss or damage arising from your failure to comply with this security."
    },
    {
      icon: FileText,
      title: "4. Payment and Refunds",
      content: "All payments are processed securely through trusted payment gateways. Prices displayed on the platform include all applicable taxes. We offer a refund policy as per our specific terms outlined in the Refund Policy page. Refund requests must be submitted within the specified timeframe."
    },
    {
      icon: Shield,
      title: "5. Intellectual Property",
      content: "All course materials, videos, content, and trademarks on the platform are the exclusive intellectual property of Leed Academy. You may not copy, distribute, modify, or republish any content without our express written permission. Any violation of intellectual property rights will result in legal action."
    },
    {
      icon: AlertCircle,
      title: "6. Limitation of Liability",
      content: "Leed Academy shall not be liable for any trading losses, financial damages, or indirect damages resulting from the use of our educational materials. Educational content is provided 'as is' without any warranties. We do not guarantee the accuracy, completeness, or reliability of any content on the platform."
    },
    {
      icon: Lock,
      title: "7. Privacy and Data Protection",
      content: "We are committed to protecting your privacy. We collect and use personal information in accordance with our Privacy Policy. We will not share your personal information with third parties except with your consent or when required by law."
    },
    {
      icon: FileText,
      title: "8. Service Termination",
      content: "We reserve the right to suspend or terminate your account at any time if you violate these terms or if your behavior is harmful to the platform or other users. In case of termination, you will lose access to all course content and purchased materials."
    },
    {
      icon: Shield,
      title: "9. Governing Law",
      content: "These Terms and Conditions are governed by the laws of the jurisdiction in which Leed Academy operates. Any disputes arising from these terms will be resolved through the competent courts in our jurisdiction."
    },
    {
      icon: AlertCircle,
      title: "10. Contact Us",
      content: "If you have any questions about these Terms and Conditions, please contact us through our contact page or via our support email."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-28 bg-gradient-to-br from-primary/5 via-background to-muted/30 overflow-hidden">
          <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />
          <div className="container mx-auto px-6 relative">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                <FileText className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-primary">
                  {language === "ar" ? "الشروط والأحكام" : "Legal Agreement"}
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-foreground mb-6 leading-tight">
                {language === "ar" ? "الشروط والأحكام" : "Terms & Conditions"}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                {language === "ar"
                  ? "يرجى قراءة هذه الشروط والأحكام بعناية قبل استخدام خدماتنا. باستخدام منصة Leed Academy، فإنك توافق على الالتزام بهذه الشروط."
                  : "Please read these Terms and Conditions carefully before using our services. By using Leed Academy platform, you agree to be bound by these terms."}
              </p>
              <div className="mt-8 flex items-center justify-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4" />
                  <span>
                    {language === "ar" 
                      ? `آخر تحديث: ${new Date().toLocaleDateString('ar-EG')}`
                      : `Last Updated: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`
                    }
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto space-y-8">
              {sections.map((section, index) => (
                <Card
                  key={index}
                  className="group hover:shadow-xl transition-all duration-300 border-0 bg-background shadow-md"
                >
                  <CardContent className="p-8">
                    <div className="flex items-start gap-6">
                      <div className="w-14 h-14 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <section.icon className="h-7 w-7 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-2xl font-semibold text-foreground mb-4">
                          {section.title}
                        </h2>
                        <p className="text-muted-foreground leading-relaxed text-lg">
                          {section.content}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Important Notice */}
        <section className="py-16 bg-primary/5">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <Card className="border-2 border-primary/20 bg-background">
                <CardContent className="p-8">
                  <div className="flex items-start gap-6">
                    <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <AlertCircle className="h-7 w-7 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-semibold text-foreground mb-4">
                        {language === "ar" ? "إشعار مهم" : "Important Notice"}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed text-lg">
                        {language === "ar"
                          ? "هذه الشروط والأحكام تشكل اتفاقية قانونية ملزمة بينك وبين Leed Academy. من خلال الوصول إلى منصتنا أو استخدامها، فإنك تقر بأنك قد قرأت وفهمت ووافقت على الالتزام بهذه الشروط. إذا كانت لديك أي أسئلة أو مخاوف، يرجى الاتصال بفريق الدعم لدينا."
                          : "These Terms and Conditions constitute a legally binding agreement between you and Leed Academy. By accessing or using our platform, you acknowledge that you have read, understood, and agree to be bound by these terms. If you have any questions or concerns, please contact our support team."}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
