# 4장. 논문 작성의 시작과 폴더 관리

학생이 논문을 다 써서 저에게 가져왔다고 해 봅시다. 교수 입장에서 얼마나 기특하겠습니까? 그런데 일을 시작한 지 반년 만에 제가 그 학생이 무슨 논문을 쓰고 있는지 처음 알았다면 얘기가 좀 다릅니다. "아, 그거 하려고 그 분석을 했어요? 그럼 이걸 해 봤어야 하는데..."라는 얘기를 지금 해서 어쩌겠습니까? 학생이 그동안 얼마나 고생했을지 눈에 선합니다. 언젠가 학생들에게 이런 얘기를 했습니다.

> 논문은 레포트가 아니거든요.

저는 학생이 논문을 쓰는 도중에 원고를 열어 보는 게 좋습니다. 학생 입장에서는 지도교수가 시시때때로 자기 워드 파일을 열어 보는 게 그다지 좋을 리가 없습니다. 저도 압니다. 그래서 어디까지 쓰면 같이 볼지부터 정해 둡니다.

---

## 논문 작성 순서

논문을 처음 쓰는 학생들이 가장 먼저 묻는 질문은 "어디서부터 시작해야 하나요?"입니다. 많은 학생이 서론(Introduction)부터 쓰려 하지만 실제 논문 작성은 폴더 세팅과 Main Figure, Results 작성으로 시작해 Introduction과 Discussion을 마지막에 함께 쓰는 네 단계로 진행합니다(그림 4-1).

1. **논문 폴더 세팅** - 드롭박스에 논문 작성을 위한 폴더를 만들고 지도교수와 공동저자에게 공유합니다.
2. **Main Figure 준비와 Results 작성** - Main Figure 2개 이상이 준비되면 Results 섹션을 작성하기 시작하고 Table S1(샘플 메타 정보)을 함께 만듭니다.
3. **전체 Figure 완성** - 모든 Main Figure를 완성합니다. Figure 1개당 Results 서브섹션 1개를 작성하는 형태로 진행하며 Methods를 병렬적으로 작성합니다.
4. **Introduction과 Discussion 작성** - Introduction에서 제기한 문제를 Discussion에서 해석하는 수미상관 관계를 맞추기 위해 두 섹션을 동시에 작성합니다.

분석 결과를 Figure로 만드는 작업은 상대적으로 간단합니다. Figure는 지도교수와 미팅하던 자료(주로 슬라이드)에서 가져와 만들 수 있습니다. Figure를 바탕으로 각 Results 섹션을 쓰다 보면 몇 개의 섹션을 거치면서 자신이 발견한 내용을 명확히 정리할 수 있습니다. 그 다음에 Introduction과 Discussion을 동시에 작성하면서 "왜 이 질문이 중요한가"를 설명하기가 훨씬 수월해집니다. Figure가 먼저 완성되어야 Results를 쓸 수 있고 Results가 명확해야 Discussion을 논리적으로 전개할 수 있습니다. 이 순서와 병렬 작업의 관계는 그림 4-1에 정리했습니다.

![논문 폴더에서 시작해 방마다 그래프가 걸린 집이 한 층씩 올라가고 마지막에 Introduction과 Discussion 지붕이 얹히는 그림](../assets/figures/ch04_fig01_building_the_paper.png)

**그림 4-1. 네 단계로 짓는 논문.** 황색 폴더에서 시작해 집을 한 채 짓습니다. 방 하나는 Figure 하나와 그 Figure를 설명하는 Results 한 절입니다. Main Figure 2개가 모이면 글을 쓰기 시작하고 집 옆의 작은 표 Table S1도 이때 만듭니다. 청록색 사다리는 나머지 Figure와 함께 쓰는 Methods입니다. 남색 지붕의 양쪽은 마지막에 함께 쓰는 Introduction과 Discussion입니다. 방의 수는 예입니다.

---

## 작업 폴더와 논문 폴더의 분리

지금까지 실험을 하거나 데이터를 분석하면서 수많은 파일을 만들어왔을 것입니다. 그래프도 그려보고 표도 만들어보고 코드도 돌려보았습니다. 그런데 막상 논문을 쓰려고 하면 어떤 파일이 최신 버전인지, 어떤 그림을 논문에 넣어야 할지 헷갈리기 시작합니다. "어? 이 그래프 어디 있더라?" "이게 최종 버전이었나? 아니면 저게 최종이었나?" "공동저자들에게 보낸 파일이 어느 거였지?" 이런 혼란을 막으려면 논문 작성을 본격적으로 시작하기 전에 **논문 전용 폴더**를 따로 만들어야 합니다. 지금까지 작업했던 폴더를 떠올려보면 대개 아래와 같은 구조로 되어 있습니다.

```
(작업 폴더의 예시)

내_연구/
  ├── 실험1_20240101/
  ├── 실험1_재실험_20240215/
  ├── 분석_코드_최종/
  ├── 분석_코드_최종_진짜최종/
  ├── 그래프_모음/
  └── 참고자료/
```

이런 구조는 **작업 폴더(working folder)**로는 괜찮지만 논문을 쓰기에는 적합하지 않습니다. 너무 많은 파일이 섞여 있고 최신 버전을 찾기 어려우며 협업이 어렵습니다. 지도교수나 공동연구자가 "지금 현재 논문에 들어갈 Figure 1을 보여주세요"라고 하면 바로 보여줄 수 있습니까? 논문 제출 시에는 Figure, Table, Supplementary 파일을 정확하게 올려야 하는데 파일이 섞여 있으면 어떤 파일을 제출할지 헷갈립니다. 파일 크기 문제도 있습니다. 작업 폴더에는 bam, vcf 같은 파일이나 fastq 같은 raw data가 들어 있어 시퀀싱 데이터가 수백 GB에 달할 수 있습니다. 이런 거대한 파일을 논문 폴더에 넣으면 드롭박스 용량도 부족하고 동기화도 느려집니다. 논문 작성과 제출에는 raw data가 직접 필요하지 않고 분석 결과를 정리한 **summary data(요약 데이터)**만 있으면 됩니다.

그래서 그림 4-2(a)처럼 **작업 폴더(Working Folder)**와 **논문 폴더(Paper Folder)**를 명확히 분리합니다. 작업 폴더는 실험과 분석을 하는 공간으로 시행착오의 흔적이 모두 남아 있고 수많은 버전의 파일이 존재하며 본인만 이해할 수 있는 구조로 되어 있습니다. 크기가 큰 raw data(시퀀싱 리드 파일, 이미지 원본 파일 등)도 여기에 보관하며 로컬 서버나 클라우드에 저장합니다. 반면 논문 폴더는 논문에 들어갈 최종 결과물만 정리하는 공간으로 현재 시점의 "최신 버전"만 보관하고 누구나 한눈에 이해할 수 있는 명확한 구조로 구성합니다. 협업자들과 공유하는 공간이며 통계 결과 테이블, 그래프용 데이터 같은 작고 정리된 summary data만 드롭박스에 저장해 실시간 동기화합니다. 논문을 저널에 제출할 때는 500GB의 raw data를 직접 제출하지 않고 Figure와 Table에 들어간 summary data(보통 수 MB)만 제출하며 raw data는 GEO나 SRA 같은 공개 데이터베이스에 업로드한 뒤 논문에는 **accession number**만 적습니다. 주방에서 요리를 하는 공간(작업 폴더)과 손님에게 내놓는 식탁(논문 폴더)은 다릅니다. 주방은 어질러져 있어도 괜찮지만 식탁은 깔끔하게 정리되어 있어야 합니다. 마찬가지로 작업 폴더에는 수백 GB의 재료(raw data)가 있지만 논문 폴더에는 완성된 요리(summary data와 Figure, Table)만 담습니다.

---

## 논문 폴더의 기본 구조

예를 들어 제가 여러분에게 "Figure 2의 b 패널을 그리는 데 쓴 데이터 좀 줘 보세요"라고 했다고 합시다. 그런데 여러분이 오늘부터 휴가입니다. 휴가지에서 노트북을 켜고 서버에 들어가 이것저것 뒤져서 파일을 찾아 저에게 보내 줘야 한다면 저는 미안하고 여러분은 짜증이 날 것입니다. 기왕 공유하는 폴더라면 제가 알아서 찾아볼 수 있게 만들어 둡시다.

### 폴더 명명 규칙

논문 폴더의 이름은 `paper_프로젝트명` 형식으로 짓습니다. 예를 들면 `paper_ASD_WGS_2024`, `paper_SingleCell_Organoid`, `paper_RareVariant_Analysis` 같은 식입니다. `paper_`로 시작하면 여러 폴더 중에서 논문 폴더를 바로 찾을 수 있고 프로젝트명을 넣으면 나중에 여러 논문을 쓸 때 구분이 쉽습니다. 간결하면서도 내용을 알아볼 수 있어야 하며 리뷰 논문의 경우엔 `review_`로 폴더를 만듭니다.

### Dropbox 폴더 생성과 공유

논문 폴더는 반드시 **드롭박스(Dropbox)**에 만듭니다. 개인적인 취향이지만 구글 드라이브는 동기화가 느립니다. 드롭박스의 유연성을 따라가기 어렵습니다. 자동 백업으로 컴퓨터가 고장나도 파일이 안전하고 버전 관리로 실수로 파일을 지워도 복구할 수 있습니다. 지도교수나 공동연구자와 실시간으로 파일을 공유할 수 있으며 학교, 집, 외부에서도 같은 파일에 접근할 수 있습니다. 드롭박스를 쓰면 여러 사람이 동시에 같은 폴더를 보면서 실시간으로 협업할 수 있습니다. Figure 1을 업데이트하면 지도교수의 컴퓨터에도 즉시 반영되고 교수가 원고에 코멘트를 달면 바로 확인할 수 있으며 공동연구자가 Table을 수정하면 모든 팀원이 최신 버전을 보게 됩니다. 이메일로 파일을 주고받으면 "어? 제가 받은 게 최신 버전인가요?" 같은 혼란이 생기지만 드롭박스를 사용하면 **항상 모든 사람이 같은 최신 버전**을 보게 됩니다. 드롭박스 폴더를 만들었다면 지도교수, 공동 1저자, 특정 부분에 기여하는 공동연구자를 초대합니다. 드롭박스에서 해당 폴더를 우클릭해 "공유(Share)"를 선택한 뒤 초대할 사람의 이메일 주소를 입력하고 "편집 가능(Can edit)" 권한으로 초대하면 파일을 업데이트할 때마다 자동 동기화되어 모든 팀원이 협업할 수 있습니다.

### 하위 폴더 구성

논문 폴더 안에는 그림 4-2(b)와 같이 다섯 개의 하위 폴더를 둡니다.

```
paper_프로젝트명/
  ├── Figures/
  ├── Supplementary_Figures/
  ├── Supplementary_Tables/
  ├── Scripts/
  └── (나중에 만들 폴더: Data/)
```

![냄비가 쌓인 주방 옆의 시험 그래프 열 개 가운데 하나만 식탁의 접시에 오르고 아래 찬장에는 원고와 그림, 표, 코드가 칸마다 들어 있는 그림](../assets/figures/ch04_fig02_kitchen_and_table.png)

**그림 4-2. 주방과 식탁으로 나눈 두 폴더.** (a) 주방인 작업 폴더에는 raw data와 시험 삼아 그린 그래프가 다 있습니다. 황색 그래프 하나를 골라 작은 요약 데이터와 함께 식탁인 논문 폴더로 옮깁니다. 큰 raw data는 GEO나 SRA에 올리고 논문에는 accession number를 적습니다. 그래프 10개는 예입니다. (b) 논문 폴더를 찬장으로 그렸습니다. 위 칸에는 원고 파일 3종과 황색으로 칠한 EndNote 압축본(`.enlx`)이 있습니다. 남색 화살표는 `Scripts/`의 코드로 다시 그리는 그림과 표입니다. 맨 아래 `Data/`는 나중에 만들 폴더라 비어 있습니다.

### Figures 폴더

Figures 폴더에는 분석 중 만든 여러 시험 그래프 가운데 논문에 넣기로 확정한 최신 버전의 Figure만 보관합니다. 예를 들어 10가지 다른 방법으로 데이터를 시각화해봤다면 그 10개의 그래프는 작업 폴더에 두고 그중에서 "이게 논문에 들어갈 거야!"라고 결정한 하나만 Figures 폴더에 넣습니다. 파일 이름은 `Figure1_v1.pdf`, `Figure2_v1.pdf`, `Figure3_v1.pdf` 형식으로 버전 번호(`v1`, `v2`, `v3`...)를 붙여 관리합니다. 수정할 때마다 버전을 올리면 나중에 "아, 이전 버전이 더 나았는데..."라고 생각될 때 돌아갈 수 있습니다.

```
Figures/
  ├── Figure1_v3.pdf (← 현재 최신)
  ├── Figure2_v2.pdf (← 현재 최신)
  ├── Figure3_v1.pdf (← 현재 최신)
  └── old/
      ├── Figure1_v1.pdf
      ├── Figure1_v2.pdf
      └── Figure2_v1.pdf
```

현재 최신 버전은 Figures 폴더 바로 아래에 두고 이전 버전들은 `old` 서브폴더에 보관합니다. 이렇게 하면 폴더를 열었을 때 현재 사용 중인 Figure만 바로 보여 명확합니다. 누군가 "지금 시점에서 최신 버전의 Figure들을 달라"고 하면 Figures 폴더의 최상위에 있는 파일을 주면 됩니다. Figures 폴더에 들어가는 모든 Figure는 **Scripts 폴더에 저장된 코드를 실행하면 누구든지 똑같이 그릴 수 있어야 합니다**. 이것이 재현 가능한 연구(reproducible research)의 핵심입니다. 예를 들어 `Figures/Figure1_v3.pdf`는 `Scripts/Figure1.R`을 실행하면 만들어져야 하고 `Figures/Figure2_v2.pdf`는 `Scripts/Figure2.R`을 실행하면 만들어져야 합니다. 이렇게 하면 리뷰어가 "Figure 1이 어떻게 만들어졌나요?"라고 물으면 코드를 보여줄 수 있고 나중에 Figure를 수정할 때 코드를 조금만 고치면 됩니다. 공동연구자가 Figure를 재생성할 수 있으며 논문 출판 후 다른 연구자들이 방법론을 정확히 이해할 수 있습니다. *Cell*이나 *Nature* 계열 저널에서는 Code Reproducibility를 확인하기 위해 이와 같은 script 작성이 필수적입니다.

### Supplementary_Figures 폴더

Supplementary_Figures 폴더에는 본문에 들어가지 않지만 Supplementary Information에 들어갈 추가 분석 결과를 보관합니다. Supplementary Figure도 Main Figure와 **동일한 수준의 퀄리티**로 작성합니다. "Supplementary"라고 해서 대충 만들면 안 되며 리뷰어들은 Supplementary도 꼼꼼히 봅니다. Main Figure에는 논문의 핵심 메시지를 전달하는 Figure, 독자가 반드시 봐야 하는 결과, 논문의 스토리 전개에 필수적인 Figure가 들어갑니다. 반면 Supplementary Figure에는 Main Figure를 뒷받침하는 추가 증거, 통계적 검증 결과(예: QC plots, validation plots), 대체 분석 방법의 결과, 세부적인 기술적 디테일이 들어갑니다. 예를 들어 Main Figure 2가 "우리가 발견한 새로운 유전자 변이"라면 Supplementary Figure S2는 "해당 변이의 검증 실험 결과"가 될 수 있습니다. Supplementary Figure도 `Scripts/FigureS1.R` 같은 코드로 재현 가능하게 관리합니다.

```
Supplementary_Figures/
  ├── FigureS1_v1.pdf (← 현재 최신)
  ├── FigureS2_v2.pdf (← 현재 최신)
  ├── FigureS3_v1.pdf (← 현재 최신)
  └── old/
      └── FigureS2_v1.pdf
```

### Supplementary_Tables 폴더

Supplementary_Tables 폴더에는 본문 밖에 배치하는 Supplementary Information용 Table을 보관합니다. 우리가 작성하는 분야의 논문에서는 Table이 공간을 많이 차지하고 Main manuscript는 Figure 중심으로 스토리를 전개할 때 효과적이므로 **거의 모든 Table을 Supplementary에 정리**합니다. Supplementary Table의 전형적인 구성을 살펴보면 **Table S1**은 샘플 메타데이터로 거의 모든 논문에 필수입니다. 보통 여러 개의 Sheet로 구성하는데 Sheet 1에는 각 Sheet에 대한 설명을, Sheet 2(Table S1A)에는 샘플 기본 정보(나이, 성별, 진단 등)를, Sheet 3(Table S1B)에는 샘플 QC 정보(시퀀싱 depth, mapping rate 등)를, Sheet 4(Table S1C)에는 필요시 추가 메타데이터를 넣습니다. **Table S2**에는 주요 분석 결과(예: 통계적으로 유의한 유전자 목록)를, **Table S3**에는 추가 분석 결과(예: pathway enrichment 결과)를 넣습니다. Supplementary Table도 `Scripts/TableS1.R` 같은 코드로 자동 생성합니다.

```
Supplementary_Tables/
  ├── TableS1_v1.xlsx (← 현재 최신)
  ├── TableS2_v2.xlsx (← 현재 최신)
  ├── TableS3_v1.xlsx (← 현재 최신)
  └── old/
      └── TableS2_v1.xlsx
```

---

## Scripts 폴더

Scripts 폴더는 Figure와 Table을 만드는 코드를 저장해 **논문의 재현성(reproducibility)을 뒷받침하는 핵심 폴더**입니다. 많은 저널이 재현성을 강조하며 분석 코드 제출을 요구하고 논문 심사에서도 코드 관리 상태를 비중 있게 봅니다. 원시 데이터를 분석한 코드는 작업 폴더에 그대로 두고 Scripts 폴더에는 Figure를 조합하고 레이아웃을 만드는 코드, Table을 최종 포맷으로 정리해 엑셀로 저장하는 코드, 여러 분석 결과를 모아 하나의 Figure나 Table로 만드는 코드만 모읍니다.

```
Scripts/
  ├── Figure1.R          # Main Figure 1 생성
  ├── Figure2.R          # Main Figure 2 생성
  ├── Figure3.R          # Main Figure 3 생성
  ├── FigureS1.R         # Supplementary Figure S1 생성
  ├── FigureS2.R         # Supplementary Figure S2 생성
  ├── TableS1.R          # Supplementary Table S1 생성
  ├── TableS2.R          # Supplementary Table S2 생성
  └── utils.R            # 공통으로 사용하는 함수들
```

### Scripts 폴더 작성 시점

Scripts 폴더의 코드는 **논문 작성 초기부터 작성하고 계속 업데이트**합니다. 많은 학생이 "논문이 거의 다 끝나면 코드를 정리해야지"라고 미루다가 큰 어려움을 겪습니다. 처음부터 스크립트를 관리하면 Figure를 수정할 때마다 코드만 조금 고치면 되고 리뷰어가 수정을 요구하면 코드를 다시 실행하기만 하면 되며 나중에 "이 Figure를 어떻게 만들었더라?" 하고 헤매지 않습니다. 논문을 제출할 때는 Scripts 폴더의 코드를 GitHub에 업로드하거나 Zenodo에 올려 DOI를 받고 논문의 "Data and Code Availability" 섹션에 아래처럼 적습니다.

> All code used to generate the figures and tables is available on GitHub (저장소 주소) and archived on Zenodo (보관한 버전의 DOI).

괄호 안에는 실제 주소와 DOI를 넣습니다. 제가 링크를 눌러 들어갔을 때 최종 Figure를 그린 버전의 코드를 찾을 수 있어야 합니다.

### Multi-panel Figure 생성 스크립트 예시

논문의 Figure는 보통 여러 개의 panel을 조합한 multi-panel plot입니다. R의 `cowplot` 패키지를 사용하면 이를 쉽게 만들 수 있습니다. 다음은 `Scripts/Figure1.R`로 Figure 1을 생성하는 예시입니다.

```r
# Figure1.R
# Figure 1: Overview of study design and sample characteristics
# Author: [Your Name]
# Date: 2024-01-15

# Load libraries
library(ggplot2)
library(cowplot)
library(readr)

# Load data
sample_data <- read_csv("../Data/sample_metadata.csv")
seq_stats <- read_csv("../Data/sequencing_statistics.csv")

# Panel A: Study design schematic
# (이 부분은 보통 일러스트레이터로 만들어서 이미지 파일로 불러옴)
panel_a <- ggdraw() +
  draw_image("../Data/study_design.png")

# Panel B: Sample distribution by diagnosis
panel_b <- ggplot(sample_data, aes(x = diagnosis, fill = diagnosis)) +
  geom_bar() +
  theme_cowplot() +
  labs(x = "Diagnosis", y = "Number of samples")

# Panel C: Sequencing depth distribution
panel_c <- ggplot(seq_stats, aes(x = mean_depth)) +
  geom_histogram(bins = 30, fill = "steelblue") +
  theme_cowplot() +
  labs(x = "Mean sequencing depth", y = "Count")

# Combine panels
figure1 <- plot_grid(
  panel_a, panel_b, panel_c,
  labels = c("A", "B", "C"),
  ncol = 3,
  rel_widths = c(1, 1, 1)
)

# Save
ggsave("../Figures/Figure1_v1.pdf",
       figure1,
       width = 12,
       height = 4,
       dpi = 300)
```

이 코드를 실행하면 `Figures/Figure1_v1.pdf`가 생성되며 나중에 Figure를 수정하고 싶으면 코드를 고치고 다시 실행하면 됩니다.

### Table S1 생성 스크립트 예시

Table S1(샘플 메타데이터)은 거의 모든 논문에 필수이며 코드로 자동 생성합니다. 다음은 `Scripts/TableS1.R`로 다중 시트 엑셀 파일을 만드는 예시입니다.

```r
# TableS1.R
# Supplementary Table S1: Sample metadata
# Author: [Your Name]
# Date: 2024-01-15

# Load libraries
library(openxlsx)
library(readr)
library(dplyr)

# Create a new workbook
wb <- createWorkbook()

# Sheet 1: Description
addWorksheet(wb, "Description")
description <- data.frame(
  Sheet = c("Table S1A", "Table S1B", "Table S1C"),
  Description = c(
    "Basic sample information (age, sex, diagnosis)",
    "Quality control metrics (sequencing depth, mapping rate)",
    "Additional metadata (ethnicity, medication)"
  )
)
writeData(wb, "Description", description)

# Sheet 2: Table S1A - Basic information
addWorksheet(wb, "Table S1A")
basic_info <- read_csv("../Data/sample_basic_info.csv") %>%
  select(sample_id, age, sex, diagnosis, batch)
writeData(wb, "Table S1A", basic_info)

# Sheet 3: Table S1B - QC metrics
addWorksheet(wb, "Table S1B")
qc_metrics <- read_csv("../Data/sample_qc_metrics.csv") %>%
  select(sample_id, mean_depth, mapping_rate, duplication_rate)
writeData(wb, "Table S1B", qc_metrics)

# Sheet 4: Table S1C - Additional metadata
addWorksheet(wb, "Table S1C")
additional_meta <- read_csv("../Data/sample_additional_metadata.csv") %>%
  select(sample_id, ethnicity, medication, family_history)
writeData(wb, "Table S1C", additional_meta)

# Save
saveWorkbook(wb, "../Supplementary_Tables/TableS1_v1.xlsx", overwrite = TRUE)
```

이 코드를 실행하면 `Supplementary_Tables/TableS1_v1.xlsx`가 생성됩니다.

---

## 원고 MS 워드 파일 구성

우리 연구실에서는 논문 한 편을 쓰는 데 워드 파일이 세 개나 필요합니다. 정작 제가 원고를 읽고 싶은데 Methods만 열었다 닫았다 하지 않도록 파일 이름에 각각의 용도를 적어 둡니다.

### Main Manuscript 파일 분리

1. `Manuscript_[프로젝트명]_Main_v1.0.docx` - Title, Abstract, Introduction, Results, Discussion, References를 포함합니다.
2. `Manuscript_[프로젝트명]_Methods_v1.0.docx` - Methods 섹션만 별도로 작성합니다. Methods는 보통 매우 길고 기술적이어서 Main manuscript와 분리하면 관리가 편리합니다.
3. `Supplementary_Information_v1.0.docx` - Supplementary Figure legends, Supplementary Table legends, 추가적인 Methods 항목을 포함합니다.

Main manuscript가 너무 길면 편집이 어렵고 Methods는 기술적 디테일이 많아 분리하면 깔끔하며 저널 제출 시에도 Main manuscript와 Supplementary를 별도 파일로 올리는 경우가 많습니다. 예를 들어 `paper_ASD_WGS_2024` 폴더에는 아래 세 파일이 최상위에 놓입니다.

```
paper_ASD_WGS_2024/
  ├── Manuscript_ASD_WGS_Main_v1.0.docx
  ├── Manuscript_ASD_WGS_Methods_v1.0.docx
  ├── Supplementary_Information_v1.0.docx
  └── ...
```

### 버전 관리 규칙

원고 파일도 파일명에 버전 번호를 붙여 관리합니다. 기본 버전 형식은 `v1.0`, `v1.1`, `v1.2`처럼 구성합니다. 첫 번째 숫자(1)는 큰 변경이 있을 때 올리는 major version이고 두 번째 숫자(0, 1, 2)는 작은 수정이 있을 때 올리는 minor version이며 세 번째 숫자(선택)는 공동저자가 회람 중 수정본을 돌려줄 때 쓰는 patch version입니다(예: `v1.0.1_JYA`).

> **참고**: Figure와 Table 파일은 원고처럼 다자간 회람 사이클이 많지 않으므로 `v1`, `v2`, `v3`처럼 정수 하나만 사용합니다(예: `Figure1_v1.pdf`, `TableS1_v1.xlsx`). 원고(semver 스타일)와 Figure, Table(정수)의 버전 체계를 구분해 사용합니다.

```
Manuscript_Main_v1.0.docx (초안)
Manuscript_Main_v1.1.docx (교수님 코멘트 반영)
Manuscript_Main_v1.2.docx (공동저자 코멘트 반영)
Manuscript_Main_v2.0.docx (구조를 크게 바꿈)
Manuscript_Main_v2.1.docx (리뷰어 코멘트 반영)
```

새 버전을 만들 때마다 이전 버전은 `old/` 폴더로 옮겨 논문 폴더의 최상위에는 현재 작업 중인 최신 버전만 보이게 유지합니다.

---

## EndNote 라이브러리 관리

논문을 쓸 때 reference 관리는 필수적입니다. 우리 연구실은 EndNote를 사용합니다. 35만 원가량 되는 프로그램을 고려대에서는 무료로 제공합니다...

### EndNote 라이브러리 파일 위치

EndNote 라이브러리는 `.enl` 파일(라이브러리 파일)과 `.Data` 폴더(PDF 파일들이 저장된 폴더) 두 가지로 구성되며 이 둘은 같은 폴더에 함께 둡니다. 그런데 드롭박스 논문 폴더에 파일이고 뭐고 죄다 넣으라고 해 놓고 이 두 개는 예외입니다. 동기화 중에 라이브러리가 손상될 수 있어 [UCL 도서관의 EndNote 안내](https://library-guides.ucl.ac.uk/endnote/creating-and-saving-an-endnote-library)에서는 동기화 폴더 밖에서 라이브러리를 열어 쓰라고 합니다. 작업할 때는 내 컴퓨터에 이렇게 둡니다.

```
local_references/paper_ASD_WGS_2024/
  ├── References_ASD_WGS.enl
  ├── References_ASD_WGS.Data/
  │   ├── PDF/
  │   │   ├── paper1.pdf
  │   │   ├── paper2.pdf
  │   │   └── ...
  └── ...
```

공동저자에게 보낼 때는 EndNote에서 라이브러리를 압축해 `References_ASD_WGS.enlx`를 만들고 그 파일을 드롭박스 논문 폴더에 넣습니다. 받는 사람도 파일을 동기화 폴더 밖으로 복사해 엽니다. 파일 확장자 맨 뒤에 x가 하나 더 있습니다.

### EndNote 활용 방법

워드에서 글을 쓸 때는 EndNote의 **Cite While You Write**("Insert Citation") 기능을 사용합니다. 이렇게 하면 reference가 자동으로 formatting되고 나중에 저널을 바꿔도 reference style을 쉽게 변경할 수 있습니다. 논문을 쓰면서 계속 새로운 reference가 늘어나므로 라이브러리를 깔끔하게 유지하려면 각 reference에 Keywords를 추가하고(예: "autism", "WGS", "de novo"), Rating을 매기며(핵심 논문은 5점), Notes에 간단한 메모를 남깁니다(예: "이 논문은 우리 Discussion에서 인용").

---

## 공동저자 원고 공유와 버전 관리

여러분이 쓴 논문에 제가 수정을 잔뜩 해서 돌려주었다고 합시다. 워드 파일을 열면 온통 빨갛습니다. 한꺼번에 까맣게 만드는 아주 간단한 방법이 있습니다. Accept All Changes를 누르면 됩니다. 그러면 제가 공들여서 틀리게 고쳐 놓은 문장들까지 고스란히 여러분의 논문에 들어갑니다.

가령 여러분은 100가족을 분석했다고 썼는데 제가 100명으로 고쳐 놓았다면 어떻게 하겠습니까? "교수님, 부모까지 300명입니다"라고 코멘트를 남기고 제가 고친 부분을 Reject하면 됩니다. 학생이 직접 분석했으니 저보다 정확히 알 수밖에 없습니다. 그런데 원래 썼던 100가족이라는 표현을 왜 제가 100명으로 이해했겠습니까? 바로 앞 문장에 아이들을 몇 명 모집했다는 얘기를 써 놓고 그다음 문장에 뜬금없이 가족 수가 나왔을 수도 있습니다. 이럴 때는 제가 고쳐 놓은 100명을 거절하고 아예 100가족 300명이라고 다시 쓰면 되겠습니다.

### 원고 공유 시점

초안도 없이 빈 폴더만 공유하면 공동저자들이 무엇을 해야 할지 모르고 논문을 거의 다 쓰고 제출 직전에 공유하면 공동저자의 피드백을 반영할 시간이 부족합니다. 적절한 공유 시점은 Main Figure 2개 이상이 완성되고 Results 초안이 어느 정도 작성되었을 때입니다. 이 시점이면 논문의 방향이 명확해 공동저자들이 구체적인 피드백을 줄 수 있습니다.

### 워드 파일의 Track Changes 기능

공동저자들과 원고를 주고받을 때는 워드의 **Track Changes** 기능을 반드시 사용합니다. Track Changes는 문서의 추가, 삭제, 변경 내역을 자동으로 기록해 누가 언제 무엇을 바꿨는지 모두 보여주는 기능입니다. 워드 상단 메뉴에서 `Review → Track Changes`를 클릭해 켜 두면 이후 수정하는 모든 내용이 자동으로 추적됩니다. 이 기능을 켜 두어야 수정 전 원본을 보존한 채 누가 무엇을 고쳤는지 정확히 확인하고 각 수정사항을 Accept 또는 Reject하며 여러 사람의 피드백을 효율적으로 통합할 수 있습니다.

### 1저자의 원고 업데이트 규칙

1저자로서 공동저자의 피드백을 받아 새 버전을 만들 때는 네 가지 규칙을 따릅니다. 첫째, 수정할 때마다 두 번째 숫자인 minor version을 하나씩 올립니다(작은 수정은 `v2.6.1`, `v2.6.2`처럼 세 번째 숫자를 쓸 수도 있습니다). 둘째, 공동저자가 Track Changes로 수정한 파일을 받으면 수정한 부분을 하나씩 읽고 동의하면 Accept(수락), 동의하지 않으면 Reject(거절)하거나 직접 다시 씁니다. 새 버전을 만들 때는 검토를 마친 부분의 수정 표시를 정리한 뒤 다음 회람을 시작합니다. 이전 버전의 수정 표시가 그대로 남아 있으면 어떤 것이 새로운 수정인지 구분하기 어렵고 검토자가 혼란스러워합니다. 셋째, 원고를 버전 업해 회람할 때 **해결된 코멘트는 반드시 삭제**합니다. 예를 들어 다른 저자가 `v2.0`에 "이 문장 불명확함. 다시 써주세요"라는 코멘트를 달았고 그 문장을 수정했다면 `v2.1`을 만들 때 해당 코멘트를 지웁니다. 아직 해결하지 못한 문제, 논의가 더 필요한 부분, 다음 버전에서 다룰 예정인 사항만 남겨 두어야 검토자가 미처리 항목에만 집중할 수 있습니다.

```
Manuscript_Main_v2.6.docx (공동저자에게 보낸 버전)

         ↓ (피드백 받고 수정)

Manuscript_Main_v2.7.docx (새 버전)
```

넷째, 이전 버전 파일명에 수정한 저자의 이니셜이 붙어 있었다면 새 버전을 만들 때 이니셜을 삭제해 "이니셜 없는 파일 = 공식 최신 버전"이라는 규칙을 명확히 유지합니다.

```
Manuscript_Main_v2.6_JYA.docx (다른 저자가 수정한 버전)

         ↓ (수정사항 반영 후)

Manuscript_Main_v2.7.docx (1저자가 정리한 새 버전)
```

### 공동저자의 원고 검토와 수정 규칙

반대로 공동연구자나 공동저자로서 다른 사람의 원고를 검토하고 수정할 때는 세 가지 규칙을 지킵니다. 절대 규칙은 원고를 고치기 전에 반드시 워드의 **Review → Track Changes**를 켜는 일입니다. Track Changes 없이 직접 수정하면 원저자가 무엇이 바뀌었는지 파악할 수 없고 동의하지 않은 수정이 그대로 들어가 논의의 여지가 사라집니다. 수정 후 저장할 때는 버전을 한 단계 올리고(예: `v2.6` → `v2.6.1`) 파일명 맨 뒤에 **본인 이니셜을 추가**합니다. 이렇게 하면 누가 수정했는지 분명하고 원본 파일이 보존되며 1저자가 여러 사람의 피드백을 쉽게 통합할 수 있습니다. 직접 수정 외에 의견을 남길 때는 코멘트를 적극 활용합니다. "이 부분 데이터가 정확한가요?", "이 문장을 이렇게 바꾸는 건 어떨까요?", "Figure 2를 여기로 옮기면 어떨까요?"처럼 코멘트는 제안으로, Track Changes는 직접 수정으로 구분해 함께 사용합니다.

```
받은 파일: Manuscript_Main_v2.6.docx
수정 후: Manuscript_Main_v2.6.1_HJL.docx
```

### 버전 관리 워크플로우 예시

1저자와 공동저자 여러 명이 원고를 주고받으며 버전을 정리하는 전형적인 순환 절차는 아래 6단계로 진행됩니다.

1. 학생(1저자)이 초안을 작성합니다: `Manuscript_Main_v1.0.docx` → 공동저자에게 공유
2. 다른 저자가 수정합니다: `Manuscript_Main_v1.0.docx` (받음) → Track Changes로 수정 → `Manuscript_Main_v1.0.1_JYA.docx` (저장 후 학생에게 공유)
3. 학생이 수정사항을 반영합니다: `Manuscript_Main_v1.0.1_JYA.docx` (받음) → 수정사항 검토, Accept/Reject, 추가 수정 → `Manuscript_Main_v1.1.docx` (정리 완료, 다시 공동저자에게 공유)
4. 공동연구자에게도 검토를 요청합니다: `Manuscript_Main_v1.1.docx` → 공동연구자 A, B에게 공유
5. 두 공동연구자가 각각 수정합니다: 공동연구자 A는 `Manuscript_Main_v1.1.1_KSM.docx`, 공동연구자 B는 `Manuscript_Main_v1.1.2_LHJ.docx`로 저장합니다.
6. 학생이 모든 피드백을 통합합니다: 두 파일을 모두 검토해 수정사항을 반영하고 새 공식 버전 `Manuscript_Main_v1.2.docx`를 생성합니다.

이런 순환을 반복하면서 원고가 발전합니다.

<iframe src="../assets/animations/ch04-manuscript-version-cycle.html" title="애니메이션 4-1. Dropbox 폴더의 원고 버전 관리와 협업 순환" loading="lazy" style="display:block;width:100%;height:546px;margin:1.5em 0 1em;border:0">

![애니메이션 4-1. Dropbox 폴더의 원고 버전 관리와 협업 순환](../assets/animations/ch04-manuscript-version-cycle.png)

</iframe>

공유 Dropbox 폴더 최상위에는 이니셜 없는 공식 최신 원고 하나만 유지합니다. 지도교수(JYA)가 Track Changes와 코멘트를 달아 돌려준 `v1.0.1_JYA`를 1저자가 수락하고 정리해 `v1.1`로 올린 뒤 이전 파일은 `old/` 폴더로 옮기며 공동저자 KSM과 LHJ의 병렬 검토본 역시 하나로 통합해 깨끗한 `v1.2`를 만들고 구버전을 모두 `old/`에 보관합니다.

---

## 완성된 논문 폴더 구조

지금까지 다룬 원고 파일, EndNote 라이브러리 압축본, 그림과 표, 스크립트, 구버전 폴더를 모두 모으면 완성된 논문 폴더는 다음과 같은 형태가 됩니다.

```
paper_ASD_WGS_2024/
  │
  ├── Manuscript_ASD_WGS_Main_v2.1.docx (← 현재 작업 중)
  ├── Manuscript_ASD_WGS_Methods_v1.2.docx (← 현재 작업 중)
  ├── Supplementary_Information_v1.0.docx (← 현재 작업 중)
  ├── References_ASD_WGS.enlx
  │
  ├── old/
  │   ├── Manuscript_ASD_WGS_Main_v1.0.docx
  │   ├── Manuscript_ASD_WGS_Main_v1.1.docx
  │   ├── Manuscript_ASD_WGS_Main_v2.0.docx
  │   └── Manuscript_ASD_WGS_Methods_v1.0.docx
  │
  ├── Figures/
  │   ├── Figure1_v3.pdf (← 현재 최신)
  │   ├── Figure2_v2.pdf (← 현재 최신)
  │   ├── Figure3_v1.pdf (← 현재 최신)
  │   ├── Figure4_v1.pdf (← 현재 최신)
  │   └── old/
  │       ├── Figure1_v1.pdf
  │       ├── Figure1_v2.pdf
  │       └── Figure2_v1.pdf
  │
  ├── Supplementary_Figures/
  │   ├── FigureS1_v1.pdf (← 현재 최신)
  │   ├── FigureS2_v2.pdf (← 현재 최신)
  │   ├── FigureS3_v1.pdf (← 현재 최신)
  │   └── old/
  │       └── FigureS2_v1.pdf
  │
  ├── Supplementary_Tables/
  │   ├── TableS1_v1.xlsx (← 현재 최신)
  │   ├── TableS2_v2.xlsx (← 현재 최신)
  │   ├── TableS3_v1.xlsx (← 현재 최신)
  │   └── old/
  │       └── TableS2_v1.xlsx
  │
  └── Scripts/
      ├── Figure1.R
      ├── Figure2.R
      ├── Figure3.R
      ├── FigureS1.R
      ├── FigureS2.R
      ├── TableS1.R
      ├── TableS2.R
      └── utils.R
```

이 구조를 갖추면 어떤 파일이 최신인지 한눈에 알 수 있고 Figure와 Table 개수가 명확하며 공동저자에게 공유하거나 저널에 투고할 때도 번거롭지 않습니다.

---

## 파일 관리와 협업에서 잦은 실수

제가 읽고 있는 버전은 `v2.1`인데 학생은 지금 `v2.3`을 고치고 있습니다. 제가 반나절을 들여 고친 문단을 그 학생이 어제 통째로 지웠다고 하면... 가급적 이런 소식은 일찍 알려 주시기 바랍니다.

### 파일 관리 실수

논문 폴더에 테스트 코드, 실패한 분석 결과, 중간 산물을 섞어 넣으면 폴더가 금방 지저분해집니다. 작업 과정의 모든 파일은 작업 폴더에 두고 최종 결과물만 논문 폴더로 복사해 두 공간을 엄격히 분리합니다. 파일 이름을 `Figure1_final.pdf`, `Figure1_final2.pdf`, `Figure1_final_final.pdf`로 짓는 습관도 피합니다. 앞서 설명한 버전 체계(Figure와 Table은 `_v1`, `_v2`, 원고는 `_v1.0`, `_v1.1`)로 관리하며 파일명에 "final"이라는 단어는 절대 쓰지 않습니다. 논문에서 "final"은 없습니다. 항상 수정이 필요하기 때문입니다.

### 초기 준비 실수

논문을 거의 다 쓰고 나서 Table S1(샘플 메타데이터)을 만들려고 하면 샘플 정보를 다시 정리하거나 분석을 되풀이하게 됩니다. 논문 작성을 시작하는 첫날 `TableS1_v1.xlsx`를 만들고 처음에는 불완전하더라도 논문을 쓰면서 계속 업데이트합니다. 로컬 컴퓨터에만 파일을 저장하면 공동저자에게 파일을 매번 이메일로 보내야 해 버전 관리가 엉망이 되므로 논문 폴더를 만들자마자 드롭박스에 올려 지도교수와 공유합니다. 또한 Title부터 References, Methods, Supplementary까지 모든 내용을 한 파일에 쓰면 문서가 지나치게 길어져 편집이 불편하므로 Main manuscript, Methods, Supplementary를 세 개의 분리된 파일로 관리합니다.

### 협업 실수

다른 저자가 Track Changes 없이 원고를 직접 고쳐 보내면 1저자가 변경 내역을 알 수 없으므로 협업 초기에 모든 팀원에게 "반드시 Track Changes를 켜고 수정해주세요"라고 미리 안내합니다. 여러 저자가 동시에 같은 파일을 받아 수정하면 버전 충돌이 생기므로 한 사람씩 순차적으로 검토하거나 서로 다른 섹션(예: 한 사람은 Introduction, 다른 사람은 Discussion)을 나누어 맡거나 명확히 다른 버전 번호(`v1.0.1_A`, `v1.0.2_B`)를 부여합니다. 새 버전을 만들 때는 이미 반영한 코멘트를 과감히 삭제합니다(필요하면 "v1.1에서 수정 완료" 같은 메모를 남기고 지웁니다). 마지막으로 여러 사람이 각자 "최종 버전"이라고 생각하는 파일을 만들지 않도록 "1저자가 공식 버전을 관리하고 이니셜 없는 파일만 공식 버전으로 인정한다"는 규칙을 처음부터 공유합니다.

---

## 학생들이 자주 묻는 질문

논문은커녕 분석도 채 시작하지 않은 학생에게 논문 폴더부터 만들라고 하니 이런 질문이 나올 법도 합니다. "교수님, 저도 지금 만들어야 하나요?"

### 논문 폴더 생성 시점

지금 당장! **논문 폴더는 분석을 시작할 때 함께 만듭니다.** 많은 학생이 분석이 다 끝나면 논문 폴더를 만들려고 미루지만 분석하면서 동시에 정리하면 훨씬 효율적입니다. 좋은 결과가 나올 때마다 바로 논문 폴더에 정리하면 나중에 "어떤 결과가 어디 있더라?" 하고 헤매지 않습니다. Supplementary Table S1(샘플 메타데이터)을 초반부터 채워 갈 수 있고 실험이나 분석을 하자마자 Methods를 적어 두면 6개월 뒤에 "이 분석을 어떻게 했더라?" 하고 기억을 더듬지 않아도 됩니다. 논문 폴더가 미리 준비되어 있고 Table S1과 Methods가 어느 정도 쌓여 있으면 본격적으로 논문을 쓸 때 심리적 부담이 크게 줄어듭니다.

### 타겟 저널 결정 시점

타겟 저널은 연구를 시작할 때 지도교수와 먼저 논의하고 Figure가 2개 정도 준비되어 지도교수가 "이제 논문을 쓸 때가 되었다"라고 할 시점에 대략 정합니다. 타겟 저널이 정해지면 그 저널의 Author Guidelines를 확인해 Figure 개수 제한, 단어 수 제한, 포맷 요구사항 등을 미리 파악할 수 있습니다.

### 논문 전체 분량 기준

분량은 투고할 저널의 가이드라인을 확인해 맞춥니다. 다만 처음부터 "3,000단어 안에 써야 해"라고 생각하면 글쓰기가 위축되므로 우선 하고 싶은 말을 다 쓰고 이후에 문장을 교정하고 재배치하면서 분량을 조절합니다.

### Figure와 본문 작성 순서

일반적으로는 Figure를 먼저 작성하고 본문을 씁니다. Figure가 있으면 Results를 쓸 때 "이 Figure는 이런 것을 보여준다"라고 구체적으로 설명할 수 있습니다. 반대로 본문을 먼저 스토리처럼 작성하고 그 전개에 맞춰 결과를 배치하면서 Figure를 그린 뒤 본문의 내용을 정확하게 다듬는 방법도 가능합니다. 본인에게 맞는 방식을 연습해 봅시다.

### Illustrator 활용과 Figure 편집 도구

우리 연구실은 일러스트레이터로 Figure를 작업하며 일러스트레이터 작업 능력은 필수입니다. R이나 Python으로 그래프를 그린 뒤 일러스트레이터에서 레이아웃을 조정하고 레이블을 추가하는 방식으로 작업합니다. 처음에는 어렵게 느껴지지만 몇 번 연습하면 금방 익숙해집니다.

### Main Figure와 Supplementary Figure 구분 기준

처음에는 Main Figure를 염두에 두고 Figure를 준비합니다. 그렇게 그리다 보면 스토리 전개상 우선순위가 높은 Figure들이 선별됩니다. 그렇게 주전과 후보 선수를 선별해 가며 논문의 핵심 메시지를 전달하는 데 꼭 필요한 Figure는 Main Figure로, 추가 검증이나 세부 사항을 보여주는 Figure는 Supplementary Figure로 분류합니다(그림 4-3).

![축구장에 Main Figure 다섯 개가 서 있고 경기장 밖 벤치에 Supplementary Figure 여섯 개가 앉아 있는 그림](../assets/figures/ch04_fig03_starters_and_bench.png)

**그림 4-3. 주전과 후보로 나눈 Figure.** 경기장의 그래프 다섯 개는 핵심 메시지를 전하는 Main Figure이고 벤치의 여섯 개는 추가 검증이나 세부 사항을 보여주는 Supplementary Figure입니다. 그래프의 수와 모양은 예입니다.
