import Image from "next/image";
import styles from "../styles/Home.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <Image
        src="/images/profile.jpg"
        alt="Profile picture"
        width={200}
        height={200}
        priority
      />
      <h1>Your Name</h1>
      <p>Frontend Developer</p>
    </div>
  );
}
