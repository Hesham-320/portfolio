import Portfolio from "../../../components/Portfolio";
import { en } from "../../../content/en";
import { withBase } from "../../../lib/base";

export default function Page() {
  return <Portfolio content={en} cvHref={withBase("/en/cv/")} />;
}
