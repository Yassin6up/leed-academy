import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/lib/i18n";
import { Card, CardContent } from "@/components/ui/card";
import { DollarSign, Clock, CheckCircle, XCircle, AlertTriangle, HelpCircle } from "lucide-react";

export default function RefundPolicy() {
  const { language } = useLanguage();

  const sections = language === "ar" ? [
    {
      icon: DollarSign,
      title: "1. نظرة عامة على سياسة الاسترداد",
      content: "في Leed Academy، نحن ملتزمون برضا عملائنا. نحن نقدم سياسة استرداد الأموال لضمان ثقتك في خدماتنا التعليمية. توضح هذه السياسة الشروط والإجراءات لطلب استرداد الأموال لشراء الدورات والاشتراكات."
    },
    {
      icon: Clock,
      title: "2. مدة ضمان استرداد الأموال",
      content: "نحن نقدم ضمان استرداد الأموال لمدة 30 يومًا لمعظم دوراتنا. يمكنك طلب استرداد كامل للمبلغ إذا لم تكن راضيًا عن الدورة خلال 30 يومًا من تاريخ الشراء. ينطبق هذا الضمان على الدورات الفردية والحزم التدريبية، مع بعض الاستثناءات المذكورة أدناه."
    },
    {
      icon: CheckCircle,
      title: "3. معايير الأهلية للاسترداد",
      content: "للتأهل للحصول على استرداد كامل، يجب تقديم الطلب خلال 30 يومًا من تاريخ الشراء. يجب أن يكون الحساب نشطًا وبحالة جيدة. يجب ألا يكون قد تم استخدام أكثر من 30٪ من محتوى الدورة. لا يجوز انتهاك أي شروط خدمة أو سياسات المنصة."
    },
    {
      icon: XCircle,
      title: "4. الحالات غير المؤهلة للاسترداد",
      content: "لا يمكن استرداد الأموال في الحالات التالية: بعد انقضاء فترة 30 يومًا، إذا تم استكمال أكثر من 30٪ من الدورة، في حالة انتهاك شروط الخدمة أو سوء السلوك، للدورات المخفضة أو العروض الترويجية الخاصة (ما لم يُنص على خلاف ذلك)، لحسابات تم تعليقها أو إنهاؤها بسبب انتهاكات."
    },
    {
      icon: Clock,
      title: "5. معالجة طلبات الاسترداد",
      content: "بمجرد استلام طلب الاسترداد الخاص بك، سنقوم بمراجعته خلال 5-7 أيام عمل. إذا تمت الموافقة على الطلب، سيتم معالجة الاسترداد إلى طريقة الدفع الأصلية خلال 10-14 يوم عمل. ستتلقى إشعار بالبريد الإلكتروني عند الموافقة على الاسترداد وعند معالجته."
    },
    {
      icon: AlertTriangle,
      title: "6. استردادات جزئية",
      content: "في بعض الحالات، قد يتم منح استردادات جزئية بناءً على استخدام الدورة. إذا تم استكمال أكثر من 30٪ من الدورة، قد يكون مؤهلاً للحصول على استرداد متناسب. سيتم حساب الاستردادات الجزئية بناءً على محتوى الدورة المستخدم والوقت المنقضي منذ الشراء."
    },
    {
      icon: DollarSign,
      title: "7. طرق الاسترداد",
      content: "يتم معالجة جميع الاستردادات من خلال طريقة الدفع الأصلية المستخدمة في الشراء. إذا لم تعد طريقة الدفع الأصلية متاحة، يرجى الاتصال بفريق الدعم لدينا لترتيبات بديلة. قد تطبق رسوم المعاملات من قبل مزود الدفع ولن يتم استردادها."
    },
    {
      icon: CheckCircle,
      title: "8. الاشتراكات المتكررة",
      content: "للاشتراكات الشهرية أو السنوية، يمكنك إلغاؤها في أي وقت. لن يتم محاسبتك على الفترات المستقبلية بعد الإلغاء. لا تتوفر استردادات للفترات المدفوعة جزئيًا، ولكنك ستحتفظ بالوصول حتى نهاية فترة الفوترة الحالية."
    },
    {
      icon: HelpCircle,
      title: "9. كيفية طلب استرداد الأموال",
      content: "لطلب استرداد الأموال، يرجى اتباع الخطوات التالية: 1) تسجيل الدخول إلى حسابك في Leed Academy. 2) الانتقال إلى قسم 'طلباتي' أو 'الاشتراكات'. 3) حدد الدورة أو الاشتراك الذي تريد استرداد ثمنه. 4) انقر على 'طلب استرداد' واتبع التعليمات. بدلاً من ذلك، يمكنك الاتصال بفريق الدعم مباشرة من خلال صفحة الاتصال."
    },
    {
      icon: AlertTriangle,
      title: "10. حالات خاصة",
      content: "في حالات استثنائية (مثل المشاكل التقنية أو عدم إمكانية الوصول إلى المحتوى)، قد نقدم استردادًا أو رصيدًا خارج السياسة القياسية. يرجى الاتصال بفريق الدعم لمناقشة حالتك. نحن ملتزمون بإيجاد حل عادل لجميع المشكلات."
    }
  ] : [
    {
      icon: DollarSign,
      title: "1. Refund Policy Overview",
      content: "At Leed Academy, we are committed to customer satisfaction. We offer a money-back guarantee to ensure your confidence in our educational services. This policy outlines the terms and procedures for requesting refunds for course purchases and subscriptions."
    },
    {
      icon: Clock,
      title: "2. Money-Back Guarantee Period",
      content: "We offer a 30-day money-back guarantee for most of our courses. You can request a full refund if you are not satisfied with the course within 30 days from the purchase date. This guarantee applies to individual courses and course bundles, with some exceptions noted below."
    },
    {
      icon: CheckCircle,
      title: "3. Eligibility Criteria for Refunds",
      content: "To qualify for a full refund, the request must be submitted within 30 days of purchase date. Your account must be active and in good standing. No more than 30% of the course content should have been accessed or completed. No violation of terms of service or platform policies should have occurred."
    },
    {
      icon: XCircle,
      title: "4. Non-Refundable Cases",
      content: "Refunds cannot be issued in the following cases: After the 30-day period has expired, if more than 30% of the course has been completed, in case of terms of service violation or misconduct, for discounted courses or special promotional offers (unless otherwise stated), for accounts suspended or terminated due to violations."
    },
    {
      icon: Clock,
      title: "5. Refund Request Processing",
      content: "Once we receive your refund request, we will review it within 5-7 business days. If approved, the refund will be processed to your original payment method within 10-14 business days. You will receive email notifications when your refund is approved and when it's processed."
    },
    {
      icon: AlertTriangle,
      title: "6. Partial Refunds",
      content: "In some cases, partial refunds may be granted based on course usage. If more than 30% of the course has been completed, you may be eligible for a prorated refund. Partial refunds will be calculated based on the course content used and the time elapsed since purchase."
    },
    {
      icon: DollarSign,
      title: "7. Refund Methods",
      content: "All refunds are processed through the original payment method used for purchase. If the original payment method is no longer available, please contact our support team for alternative arrangements. Transaction fees charged by the payment provider may apply and will not be refunded."
    },
    {
      icon: CheckCircle,
      title: "8. Recurring Subscriptions",
      content: "For monthly or annual subscriptions, you can cancel at any time. You will not be charged for future periods after cancellation. Refunds are not available for partially used billing periods, but you will retain access until the end of the current billing cycle."
    },
    {
      icon: HelpCircle,
      title: "9. How to Request a Refund",
      content: "To request a refund, please follow these steps: 1) Log in to your Leed Academy account. 2) Navigate to 'My Orders' or 'Subscriptions' section. 3) Select the course or subscription you wish to refund. 4) Click 'Request Refund' and follow the instructions. Alternatively, you can contact our support team directly through the contact page."
    },
    {
      icon: AlertTriangle,
      title: "10. Special Cases",
      content: "In exceptional circumstances (such as technical issues or content inaccessibility), we may offer a refund or credit outside of the standard policy. Please contact our support team to discuss your situation. We are committed to finding a fair solution for all issues."
    }
  ];

  const guaranteeFeatures = language === "ar" ? [
    {
      icon: CheckCircle,
      title: "ضمان استرداد كامل",
      description: "استرداد كامل خلال 30 يومًا من الشراء"
    },
    {
      icon: Clock,
      title: "معالجة سريعة",
      description: "مراجعة خلال 5-7 أيام عمل"
    },
    {
      icon: DollarSign,
      title: "آمن ومحمي",
      description: "معالجة آمنة من خلال بوابات دفع موثوقة"
    }
  ] : [
    {
      icon: CheckCircle,
      title: "Full Money-Back",
      description: "Complete refund within 30 days of purchase"
    },
    {
      icon: Clock,
      title: "Quick Processing",
      description: "Review within 5-7 business days"
    },
    {
      icon: DollarSign,
      title: "Safe & Secure",
      description: "Secure processing through trusted gateways"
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
                <DollarSign className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-primary">
                  {language === "ar" ? "سياسة استرداد الأموال" : "Money Back Guarantee"}
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-foreground mb-6 leading-tight">
                {language === "ar" ? "سياسة استرداد الأموال" : "Refund Policy"}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                {language === "ar"
                  ? "نحن ملتزمون برضاك. تعرف على سياستنا الشاملة لاسترداد الأموال وضمان استرداد الأموال لمدة 30 يومًا."
                  : "We're committed to your satisfaction. Learn about our comprehensive refund policy and 30-day money-back guarantee."}
              </p>
              <div className="mt-8 flex items-center justify-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4" />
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

        {/* Guarantee Features */}
        <section className="py-16 bg-primary/5">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {guaranteeFeatures.map((feature, index) => (
                  <Card key={index} className="border-0 bg-background shadow-md">
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <feature.icon className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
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

        {/* Contact Section */}
        <section className="py-16 bg-gradient-to-br from-primary/5 to-background">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <Card className="border-2 border-primary/20 bg-background">
                <CardContent className="p-8">
                  <div className="flex items-start gap-6">
                    <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <HelpCircle className="h-7 w-7 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-semibold text-foreground mb-4">
                        {language === "ar" ? "هل تحتاج إلى مساعدة؟" : "Need Help?"}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed text-lg mb-6">
                        {language === "ar"
                          ? "إذا كانت لديك أي أسئلة حول سياسة الاسترداد الخاصة بنا أو تحتاج إلى مساعدة في طلب استرداد، فإن فريق الدعم لدينا هنا لمساعدتك. اتصل بنا من خلال صفحة الاتصال الخاصة بنا أو راسلنا مباشرة."
                          : "If you have any questions about our refund policy or need assistance with a refund request, our support team is here to help. Contact us through our contact page or email us directly."}
                      </p>
                      <a
                        href="/contact"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                      >
                        {language === "ar" ? "اتصل بنا" : "Contact Us"}
                      </a>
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
