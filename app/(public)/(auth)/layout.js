import Card from "@/components/Card";
import styles from "./layout.module.css";
import {fetchMe} from "@/app/data";
import {redirect} from "next/navigation";

export default async function AuthLayout({children}) {
  const user = await fetchMe();
  if (user) {
    redirect("/me");
  }
  return (
    <div className={styles.container}>
      <Card className={styles.card}>{children}</Card>
    </div>
  );
}
