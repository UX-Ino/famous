
import React from 'react';

const Privacy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto py-24 px-6 animate-fade-in">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">개인정보 처리방침</h1>
        <p className="text-slate-500">ETRIBE MINT는 회원의 개인정보를 소중히 다루며, 관련 법령을 준수합니다.</p>
      </div>

      <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-sm space-y-10 text-slate-700 leading-relaxed text-sm md:text-base">
        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4">제1조 (개인정보의 처리 목적)</h3>
          <p>회사는 다음의 목적을 위하여 개인정보를 처리합니다. 처리하고 있는 개인정보는 다음의 목적 이외의 용도로는 이용되지 않으며, 이용 목적이 변경되는 경우에는 개인정보 보호법 제18조에 따라 별도의 동의를 받는 등 필요한 조치를 이행할 예정입니다.</p>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-600">
            <li>회원 가입 및 관리: 회원제 서비스 이용에 따른 본인확인, 개인식별, 가입의사 확인, 불량회원의 부정이용 방지와 비인가 사용방지</li>
            <li>서비스 제공: 인플루언서 매칭, 캠페인 관리, 리포트 제공, 맞춤형 서비스 제공</li>
            <li>고충처리: 민원인의 신원 확인, 민원사항 확인, 사실조사를 위한 연락·통지, 처리결과 통보</li>
          </ul>
        </section>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4">제2조 (개인정보의 처리 및 보유 기간)</h3>
          <p>회사는 법령에 따른 개인정보 보유·이용기간 또는 정보주체로부터 개인정보를 수집 시에 동의받은 개인정보 보유·이용기간 내에서 개인정보를 처리·보유합니다.</p>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-600">
            <li>회원 가입 및 관리: 회원 탈퇴 시까지. 다만, 다음의 사유에 해당하는 경우에는 해당 사유 종료 시까지</li>
            <li>관계 법령 위반에 따른 수사·조사 등이 진행 중인 경우에는 해당 수사·조사 종료 시까지</li>
            <li>서비스 이용에 따른 채권·채무관계 잔존 시에는 해당 채권·채무관계 정산 시까지</li>
          </ul>
        </section>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4">제3조 (처리하는 개인정보의 항목)</h3>
          <p>회사는 회원가입, 상담, 서비스 신청 등을 위해 아래와 같은 개인정보를 수집하고 있습니다.</p>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-600">
            <li>수집항목: 아이디, 비밀번호, 이름, 이메일, 휴대전화번호, 회사명, 사업자등록번호, 업종, 주소</li>
            <li>수집방법: 홈페이지(회원가입, 문의하기)</li>
          </ul>
        </section>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4">제4조 (개인정보의 파기)</h3>
          <p>회사는 개인정보 보유기간의 경과, 처리목적 달성 등 개인정보가 불필요하게 되었을 때에는 지체 없이 해당 개인정보를 파기합니다.</p>
        </section>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4">제5조 (개인정보 보호책임자)</h3>
          <p>회사는 개인정보 처리에 관한 업무를 총괄해서 책임지고, 개인정보 처리와 관련한 정보주체의 불만처리 및 피해구제 등을 위하여 아래와 같이 개인정보 보호책임자를 지정하고 있습니다.</p>
          <div className="bg-slate-50 p-4 rounded-xl mt-4 border border-slate-100">
            <ul className="space-y-1 text-sm font-medium">
              <li>성명: 김민트</li>
              <li>직책: CPO (개인정보 보호책임자)</li>
              <li>연락처: 02-1234-5678, privacy@etribe.co.kr</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Privacy;
