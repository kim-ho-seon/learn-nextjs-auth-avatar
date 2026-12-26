import Image from "next/image";
import Link from "next/link";
import Card from "@/components/Card";
import Avatar from "@/components/Avatar";
import {fetchMe, fetchMyAvatar} from "@/app/data";
import settingImage from "@/assets/setting.svg";
import editImage from "@/assets/edit.svg";
import DownloadButton from "./components/DownloadButton";
import ShareButton from "./components/ShareButton";
import styles from "./page.module.css";

export const metadata = {
  title: "내 아바타 - avatr",
};

async function MyPage() {
  // const user = await fetchMe();
  // const avatar = await fetchMyAvatar();
  const user = {
    name: "김코드잇",
    email: "test@test.com",
  };
  const avatar = {
    skin: "tone200",
    hairType: "short1",
    hairColor: "black",
    clothes: "tshirtBasic",
    accessories: "none",
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>내 아바타</header>
      <div className={styles.avatarContainer}>
        <Link className={styles.avatarEditLink} href="/me/avatar/edit">
          <Image src={settingImage} alt="설정" />
        </Link>
        <Avatar className={styles.avatar} value={avatar} />
      </div>
      <DownloadButton avatar={avatar} userName={user?.name} />
      <ShareButton userId={user?.id} />
      <Link className={styles.profileLink} href="/me/edit">
        <Card className={styles.profile}>
          <div className={styles.label}>이름</div>
          <div className={styles.name}>{user?.name ?? ""}</div>
          <div className={styles.label}>이메일</div>
          <div className={styles.email}>{user?.email ?? ""}</div>
          <Image src={editImage} alt="편집" className={styles.edit} />
        </Card>
      </Link>
    </div>
  );
}

export default MyPage;
