# 경제신문 대시보드 (Economic Newspaper Dashboard)

실시간 경제 뉴스 및 부동산 정책 정보를 제공하는 대시보드입니다.

## 실시간 배포 및 업데이트 방법 (Auto-Deploy)

이 프로젝트는 **Render**와 **GitHub**이 연동되어 있습니다. 로컬에서 수정한 내용을 웹 공유 링크(`https://ainova-dashboard.onrender.com/`)에 실시간으로 반영하려면 다음 단계를 따르세요.

### 1. 수정 내용 반영 (Git Push)
로컬에서 파일을 수정한 후, 터미널에서 다음 명령어를 실행하여 GitHub 저장소로 업로드합니다.
```bash
git add .
git commit -m "내용 업데이트"
git push origin main
```

### 2. 자동 배포 작동
- GitHub에 코드가 업로드(Push)되면, Render가 이를 자동으로 감지합니다.
- 약 1~2분 내로 새로운 버전의 대시보드가 자동으로 빌드 및 배포됩니다.

### 3. 결과 확인
배포가 완료되면 다음 링크에서 변경된 내용을 확인할 수 있습니다.
- **공유 링크**: [https://ainova-dashboard.onrender.com/](https://ainova-dashboard.onrender.com/)

---
> [!NOTE]
> 자동 배포가 작동하지 않을 경우 [Render Dashboard](https://dashboard.render.com/)에서 `ainova-dashboard` 서비스의 **Settings > Auto-Deploy** 설정이 `Yes`로 되어 있는지 확인해 주세요.
