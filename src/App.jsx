import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import PublicLayout from "./components/layout/PublicLayout";
import DeskLayout from "./components/layout/DeskLayout";
import Ledger from "./pages/Ledger";
import Zakat from "./pages/Zakat";
import Statement from "./pages/Statement";
import NotFound from "./pages/NotFound";
import SignIn from "./pages/desk/SignIn";
import Overview from "./pages/desk/Overview";
import Approvals from "./pages/desk/Approvals";
import Record from "./pages/desk/Record";
import EntryDetail from "./pages/desk/EntryDetail";
import Audit from "./pages/desk/Audit";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<Ledger />} />
          <Route path="zakat" element={<Zakat />} />
          <Route path="statement/:month" element={<Statement />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="desk/sign-in" element={<SignIn />} />
        <Route path="desk" element={<DeskLayout />}>
          <Route index element={<Overview />} />
          <Route path="approvals" element={<Approvals />} />
          <Route path="record" element={<Record />} />
          <Route path="entries/:id" element={<EntryDetail />} />
          <Route path="audit" element={<Audit />} />
        </Route>
      </Routes>
    </>
  );
}
