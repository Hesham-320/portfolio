import Portfolio from "../../components/Portfolio";
import { ar } from "../../content/ar";
import { withBase } from "../../lib/base";

export default function Page() {
  return <Portfolio content={ar} cvHref={withBase("/cv/")} />;
}
