
import React from 'react';

const Terms: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto py-24 px-6 animate-fade-in">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">서비스 이용약관</h1>
        <p className="text-slate-500">ETRIBE MINT 서비스 이용을 위한 약관입니다.</p>
      </div>

      <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-sm space-y-10 text-slate-700 leading-relaxed text-sm md:text-base">
        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4">제1조 (목적)</h3>
          <p>본 약관은 주식회사 이트라이브(이하 "회사")가 운영하는 AI 중국 마케팅 플랫폼 ETRIBE MINT(이하 "서비스")의 이용과 관련하여 회사와 회원 간의 권리, 의무 및 책임사항, 기타 필요한 사항을 규정함을 목적으로 합니다.</p>
        </section>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4">제2조 (용어의 정의)</h3>
          <ol className="list-decimal pl-5 mt-2 space-y-1 text-slate-600">
            <li>"서비스"라 함은 회사가 제공하는 중국 인플루언서 매칭, 캠페인 관리, 성과 분석 등의 제반 서비스를 의미합니다.</li>
            <li>"회원"이라 함은 회사의 서비스에 접속하여 이 약관에 따라 회사와 이용계약을 체결하고 회사가 제공하는 서비스를 이용하는 고객을 말합니다.</li>
            <li>"아이디(ID)"라 함은 회원의 식별과 서비스 이용을 위하여 회원이 정하고 회사가 승인하는 문자와 숫자의 조합을 의미합니다.</li>
            <li>"비밀번호"라 함은 회원이 부여받은 아이디와 일치되는 회원임을 확인하고 비밀보호를 위해 회원 자신이 정한 문자 또는 숫자의 조합을 의미합니다.</li>
          </ol>
        </section>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4">제3조 (약관의 게시와 개정)</h3>
          <p>회사는 이 약관의 내용을 회원이 쉽게 알 수 있도록 서비스 초기 화면에 게시합니다. 회사는 "약관의 규제에 관한 법률", "정보통신망 이용촉진 및 정보보호 등에 관한 법률" 등 관련 법령을 위배하지 않는 범위에서 이 약관을 개정할 수 있습니다.</p>
        </section>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4">제4조 (회원가입)</h3>
          <p>이용자는 회사가 정한 가입 양식에 따라 회원정보를 기입한 후 이 약관에 동의한다는 의사표시를 함으로서 회원가입을 신청합니다. 회사는 제1항과 같이 회원으로 가입할 것을 신청한 이용자 중 다음 각 호에 해당하지 않는 한 회원으로 등록합니다.</p>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-600">
            <li>가입신청자가 이 약관 이전에 회원자격을 상실한 적이 있는 경우</li>
            <li>등록 내용에 허위, 기재누락, 오기가 있는 경우</li>
            <li>기타 회원으로 등록하는 것이 회사의 기술상 현저히 지장이 있다고 판단되는 경우</li>
          </ul>
        </section>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4">제5조 (서비스의 제공 및 변경)</h3>
          <p>회사는 다음과 같은 업무를 수행합니다.</p>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-600">
            <li>인플루언서 정보 제공 및 추천</li>
            <li>마케팅 캠페인 중개 및 관리</li>
            <li>기타 회사가 정하는 업무</li>
          </ul>
        </section>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4">제6조 (서비스의 중단)</h3>
          <p>회사는 컴퓨터 등 정보통신설비의 보수점검·교체 및 고장, 통신의 두절 등의 사유가 발생한 경우에는 서비스의 제공을 일시적으로 중단할 수 있습니다.</p>
        </section>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4">제7조 (회원 탈퇴 및 자격 상실 등)</h3>
          <p>회원은 회사에 언제든지 탈퇴를 요청할 수 있으며 회사는 즉시 회원탈퇴를 처리합니다. 회원이 다음 각 호의 사유에 해당하는 경우, 회사는 회원자격을 제한 및 정지시킬 수 있습니다.</p>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-600">
            <li>가입 신청 시에 허위 내용을 등록한 경우</li>
            <li>다른 사람의 서비스 이용을 방해하거나 그 정보를 도용하는 등 전자상거래 질서를 위협하는 경우</li>
            <li>서비스를 이용하여 법령 또는 이 약관이 금지하거나 공서양속에 반하는 행위를 하는 경우</li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default Terms;
