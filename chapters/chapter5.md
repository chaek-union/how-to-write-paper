# 5장. Figure 작성과 구성

논문을 쓸 때 가장 먼저 해야 할 일은 **Figure를 그리는 일**입니다. 보통 우리는 데이터 분석을 하고 결과가 나오면 즉시 시각화를 합니다. 생성된 플롯과 결과를 정리해 미팅 슬라이드를 만들고 이 슬라이드에서 Figure에 들어갈 내용을 추려 Figure 파일을 작성해 봅니다. 처음 그리는 Figure는 완벽하지 않아도 됩니다. 불완전한 상태에서 먼저 Figure를 그려보는 과정 자체가 **논문의 구조를 설계하고 논리를 점검하며 부족한 부분을 발견하는 작업**이기 때문입니다. 많은 학생이 "결과가 완벽해지면 그때 Figure를 그리겠다"고 미루지만 이 접근은 논문 쓰기를 10배 더 어렵게 만듭니다. Figure는 논문의 골격이며 골격 없이 살을 붙이려고 하면 결국 무너집니다.

---

## 논문 설계도로서의 Figure

Figure를 먼저 그리면 논문의 전체 구조가 눈에 보입니다. 우리는 보통 하나의 Results 섹션에 하나의 Figure를 대응시키며 전체 논문에서 4개에서 7개 사이로 구성합니다. 먼저 Figure 1부터 마지막 Figure까지 대략적인 구성을 스케치하고 각 Figure가 어떤 질문에 답하며 어떤 데이터를 보여줄지 정합니다. 이 단계에서는 모든 패널이 완성되지 않고 일부가 "아직 분석 중"이어도 괜찮으며 Figure의 전체 구조를 먼저 잡으면 됩니다. 예를 들어 자폐 스펙트럼 장애(Autism Spectrum Disorder, ASD) 유전학 연구([Kim et al. 2025a](https://doi.org/10.1186/s13073-025-01532-7))에서 핵심 질문이 "de novo variant가 ASD 표현형에 미치는 영향은 가족 내 유전적 배경을 고려했을 때 어떻게 달라지는가?"라면 그림 5-1과 같이 Figure 4개의 골격을 먼저 설계할 수 있습니다.

- **Figure 1**: 가족 내 표현형 편차(WFSD)의 개념과 측정 방법
- **Figure 2**: WFSD를 사용한 유전자 발견 및 pathway 분석
- **Figure 3**: De novo variant의 신경발달 프로파일에 대한 효과 크기
- **Figure 4**: 가족 간 표현형 가변성이 큰 유전자 발굴

이렇게 Figure의 골격을 먼저 세우면 논문의 논리가 명확해지고 각 Figure가 하나의 주장을 담아 순서대로 전체 스토리를 구성합니다(그림 5-1).

![Figure 네 개가 교각이 되어 Results 네 절로 된 다리의 상판을 받치고 네 번째 교각에는 빈 패널이 하나 있는 그림](../assets/figures/ch05_fig01_figures_as_piers.png)

**그림 5-1. Figure가 받치는 Results.** [Kim et al. 2025a](https://doi.org/10.1186/s13073-025-01532-7)의 Figure 네 개를 교각으로, Results 네 절을 남색 상판으로 그렸습니다. 점선 화살표는 연구 질문이 1절에서 다리로 들어선다는 뜻입니다. 독자는 1절부터 4절까지 차례로 건넙니다. 황색은 그래프마다 먼저 읽을 데이터입니다. 네 번째 교각의 점선 칸은 아직 분석 중인 패널입니다. 교각에 걸린 그래프는 원래 논문의 그림을 옮기지 않고 모양만 그렸습니다.

---

## 초안 Figure와 빈 패널 활용

처음 논문을 쓰는 학생들은 분석이 끝나고 데이터가 모두 추가될 때까지 Figure 작성을 미루곤 합니다. 그러다 보면 논문 쓰기 자체가 막막해집니다. Figure는 **초안 골격(scaffold)**부터 그립니다. 모든 패널이 완성되지 않아도 빈 공간에 "Panel C: 분석 진행 중"이라고 적어 두고 나머지 패널부터 채워 나갑니다. 초안 Figure를 먼저 만들면 논문 작성이 빠르게 진행되고 짜인 구성에서 어떤 결과가 부족한지 즉시 드러납니다. 하나의 Figure 안에 들어가는 패널들 사이의 논리적 연결이 자연스러운지 점검할 수 있고 지도교수나 공동저자와 논의할 구체적인 자료도 생깁니다. 예를 들어 Figure 1 초안을 그릴 때 Panel A(부모-자녀 SRS 상관관계)와 Panel B(WFSD 계산 방법)만 완성하고 Panel C와 D는 아직 분석 중이라면 빈 패널에 placeholder를 넣어 전체 구조를 먼저 확인합니다.

```r
library(ggplot2)
library(cowplot)

# Panel A: 완성된 plot
pA <- ggplot(family_data, aes(parent_SRS, child_SRS, color = group)) +
  geom_point() +
  theme_bw() +
  labs(title = "A. Correlation of SRS scores within family")

# Panel B: 완성된 schematic
pB <- ggplot() +
  theme_void() +
  annotate("text", x = 0.5, y = 0.5, label = "B. WFSD calculation", size = 5)

# Panel C와 D: Placeholder (아직 분석 중)
placeholder_C <- ggplot() +
  theme_void() +
  annotate("text", x = 0.5, y = 0.5,
           label = "C. SRS deviation by genetic subgroup\n(분석 진행 중)",
           size = 4, color = "grey60")

placeholder_D <- ggplot() +
  theme_void() +
  annotate("text", x = 0.5, y = 0.5,
           label = "D. SRS deviation by gene category\n(분석 진행 중)",
           size = 4, color = "grey60")

# 4개 패널을 하나로 조합
fig1_draft <- plot_grid(pA, pB, placeholder_C, placeholder_D,
                        ncol = 2, align = "hv")

ggsave("Figure1_draft.pdf", fig1_draft, width = 10, height = 8)
```

이렇게 초안을 만들면 전체 Figure의 균형과 구성을 미리 볼 수 있고 Panel C와 D 분석이 완료되었을 때 placeholder만 실제 plot으로 교체하면 됩니다.

---

## Figure의 구성 요소

과학 논문의 Figure는 대부분 **multi-panel 구조**를 가집니다. 예를 들어 Figure 1은 Figure 1A, 1B, 1C, 1D처럼 여러 패널로 구성됩니다. 각 Figure는 결과 섹션과 1:1로 대응하며 섹션 제목은 Figure의 결론을 요약한 문장으로 씁니다. Figure 1은 섹션 1의 결과를 시각화한 구조이고 그 안의 A–D 패널은 스토리를 단계적으로 전개합니다. 논문을 쓰기 전 먼저 **4–6개의 Figure를 설계**하고 각 Figure가 어떤 질문에 답하고 어떤 데이터를 보여줄지 정리하면 논문의 전체 구성이 자연스럽게 잡힙니다. 실제 사례로 그림 5-2에 실은 [Kim et al. 2025a](https://doi.org/10.1186/s13073-025-01532-7) 논문의 Figure 1을 살펴봅시다.

![부모와 자녀의 SRS 점수 상관관계, WFSD 계산 도식과 분포, 유전형 그룹별 및 ASD와 DD 유전자 카테고리별 WFSD 분포](../assets/figures/Kim2025-GenomeMed-Fig1.png)

**그림 5-2. 가족 내 표현형 편차(WFSD)를 제시한 멀티패널 Figure 사례.** (A) 부모와 자녀의 SRS 점수 상관관계. (B) 부모 평균 대비 자녀 SRS 편차(WFSD) 계산 도식과 분포. (C) 유전형 그룹별(dnPTV, dnMIS, non-carrier) WFSD 분포 비교. (D) ASD 및 DD 관련 유전자 카테고리별 변이 보유자의 WFSD 분포. Source: [Kim et al. 2025a](https://doi.org/10.1186/s13073-025-01532-7). License: CC BY 4.0.

그림 5-2는 "가족 내 표현형 편차를 통해 de novo variant의 효과를 더 정확하게 측정할 수 있다"는 하나의 메시지를 네 패널에 걸쳐 A → B → C → D 순서로 전개합니다.

- **Panel A**: 부모와 자녀의 SRS 점수 간 상관관계를 보여줍니다.
- **Panel B**: WFSD(within-family standard deviation) 계산 방법을 도식화합니다.
- **Panel C**: 유전형 subgroup별로 SRS deviation 분포를 비교합니다.
- **Panel D**: ASD/DD 관련 유전자 카테고리별로 효과 크기를 층화합니다.

섹션 제목도 Figure의 결론과 정확히 일치시켜 독자가 제목만 읽어도 무엇을 보여줄지 예상하게 만듭니다.

- 나쁜 예: "Results 1: SRS scores and de novo variants"
- 좋은 예: "Family-based analyses explain varying phenotype outcomes of a de novo mutation"

---

## 손 스케치를 통한 Figure 구상

저는 논문을 쓸 때 종종 손으로 그림을 그려 Figure에 들어갈 구성 요소를 구상합니다(그림 5-3, 그림 5-4). 낙서와 같은 이런 그림은 내용을 전개할 상상을 하게 만듭니다. MBTI가 극 N은 상상을 멈출 수 없습니다.. 저는 학부 수업에서 프로그래밍을 가르칠 때도 descriptive stat 부분에서 꼭 손으로 그림을 그리는 방식을 가르칩니다. 이 과정은 데이터를 전달하는 방식을 생각해보게 만들고 plot을 만드는 접근을 쉽게 만들며 Script를 작성할 때도 도움이 됩니다. 요즘은 이런 그림을 GPT에게 보여주고 input 파일을 올려주면 적절한 코드를 작성해주기도 합니다. 세상이 참 좋아졌습니다.

![흰 A4 용지에 볼펜으로 패널 a부터 d의 분포 그래프와 유전 변이 비교 레이아웃을 구상한 저자의 첫 번째 손 스케치](../assets/figures/figure-sketch1.png)

**그림 5-3. 다중 패널 구성을 구상한 손 스케치 사례 1.** 논문 작성 초기 단계에서 A4 용지에 패널별 축과 분포 형태, 비교 그룹 배치를 직접 그려 넣어 Figure의 전체 구성을 탐색한 스케치입니다.

![파란 펜으로 변이 크기별 de novo variant 개수 축과 bad 및 good allele balance 분포를 구상한 저자의 두 번째 손 스케치](../assets/figures/figure-sketch2.png)

**그림 5-4. 변이 크기와 allele balance 분포를 구상한 손 스케치 사례 2.** 변이 크기별 빈도와 필터링 전후 allele balance 분포의 대비를 손그림으로 먼저 정리해 분석 스크립트와 플롯 구성을 설계한 예시입니다.

---

## 스크립트 기반 멀티패널 Figure 제작

처음 논문을 쓰는 학생들이 **가장 흔히 하는 실수는 분석 결과를 여러 장 출력해 PowerPoint나 Illustrator에서 조합하는 것**입니다. 제발, 절대로 이렇게 하지 말아 주시기 바랍니다. 이 방식은 당장은 편하지만 여백, 폰트, 비율이 제각각이라 최종 완성까지 **10배 이상** 시간이 걸립니다. 따라서 Figure는 처음부터 **script → plot → Illustrator 편집** 순서로 제작합니다. R의 `ggplot2`와 `cowplot`을 활용하면 모든 패널을 동일한 환경에서 출력해 **재현성과 통일성**을 확보할 수 있습니다.

### 기본 multi-panel Figure 작성 예시

```r
library(ggplot2)
library(cowplot)

# 공통 theme 정의 (모든 패널에 적용)
theme_paper <- function() {
  theme_bw(base_size = 10) +
    theme(
      panel.grid.minor = element_blank(),
      plot.title = element_text(face = "bold", size = 11),
      axis.title = element_text(size = 9),
      legend.position = "right"
    )
}

# Panel A: Scatter plot
pA <- ggplot(family_data, aes(parent_SRS, child_SRS, color = dnv_status)) +
  geom_point(alpha = 0.6, size = 1.5) +
  geom_smooth(method = "lm", se = TRUE) +
  scale_color_manual(values = c("green4", "orange2", "purple3")) +
  labs(title = "A",
       x = "SRS of parents",
       y = "SRS of offsprings") +
  theme_paper()

# Panel B: Distribution histogram
pB <- ggplot(wfsd_data, aes(WFSD, fill = group)) +
  geom_histogram(alpha = 0.7, position = "identity", bins = 30) +
  scale_fill_manual(values = c("purple3", "green3")) +
  labs(title = "B",
       x = "Within-family SD (WFSD)",
       y = "Number of individuals") +
  theme_paper()

# Panel C: Boxplot by genetic subgroup
pC <- ggplot(genetic_subgroup, aes(group, WFSD, fill = group)) +
  geom_boxplot(outlier.size = 0.5) +
  scale_fill_manual(values = c("red3", "orange2", "green3")) +
  labs(title = "C",
       x = "",
       y = "Within-family SD (WFSD)") +
  theme_paper() +
  theme(axis.text.x = element_text(angle = 45, hjust = 1))

# Panel D: Gene category stratification
pD <- ggplot(gene_category, aes(gene_type, WFSD, fill = variant_type)) +
  geom_bar(stat = "identity", position = "dodge") +
  scale_fill_manual(values = c("darkred", "orange2")) +
  labs(title = "D",
       x = "",
       y = "Mean WFSD") +
  theme_paper()

# 4개 패널을 2x2 grid로 조합
fig1 <- plot_grid(pA, pB, pC, pD,
                  ncol = 2, nrow = 2,
                  align = "hv",
                  rel_widths = c(1, 1),
                  rel_heights = c(1, 1))

# 고해상도 PDF로 저장
ggsave("Figure1_WFSD.pdf", fig1, width = 8, height = 7, dpi = 300)
```

이 코드의 핵심 세 가지는 다음과 같습니다.

1. **공통 theme 함수**(`theme_paper()`)로 모든 패널의 스타일을 통일합니다.
2. **일관된 색상 팔레트**를 사용합니다.
3. **단일 스크립트로 전체 Figure를 생성**하므로 수정이 필요할 때 코드만 고치면 됩니다.

믿거나 말거나 그림 5-5는 우리가 실제로 사용한 작업 폴더로 수천 개의 plot이 들어 있습니다. 손으로 작업할 수 없습니다. 컴퓨터가 하게 하십시오.

![Darbandi2024 연구 프로젝트의 드롭박스 Figures 폴더 안에 R 스크립트로 자동 생성한 수많은 PDF 플롯 파일이 정리된 화면](../assets/figures/code-for-plots.png)

**그림 5-5. R 스크립트로 자동 생성한 대량 플롯 파일의 실제 작업 폴더 화면.** 세포 유형과 조건별 분석에서 생성된 다수의 PDF 플롯을 코드로 일괄 관리한 실제 프로젝트 폴더(`Darbandi2024`) 예시입니다.

---

## Figure의 반복 수정과 버전 관리

논문을 쓰는 과정은 곧 Figure를 반복 수정하는 과정입니다. 분석 결과가 업데이트되면 Figure를 다시 그리고 패널 순서가 어색하면 재배열하며 지도교수가 피드백을 주면 즉시 반영합니다. 이 과정이 매일 반복되므로 PowerPoint에서 손으로 조합한 Figure는 수정할 때마다 처음부터 다시 만들어야 하지만 스크립트로 만든 Figure는 코드 몇 줄만 바꾸면 됩니다.

### Figure 버전 관리 코드 예시

```r
# Version 1: 초기 draft
ggsave("Figure1_v1_draft.pdf", fig1, width = 8, height = 7)

# Version 2: 색상 수정 후
pA <- pA + scale_color_manual(values = c("#2E8B57", "#FF8C00", "#9370DB"))
ggsave("Figure1_v2_color_revised.pdf", fig1, width = 8, height = 7)

# Version 3: 축 범위 조정 후
pA <- pA + coord_cartesian(xlim = c(30, 90), ylim = c(30, 90))
ggsave("Figure1_v3_axis_adjusted.pdf", fig1, width = 8, height = 7)

# Version 4: 최종 정리본
ggsave("Figure1_v4.pdf", fig1, width = 8, height = 7)
```

Figure를 매일 수정하면서 논문의 논리가 점점 명확해집니다. 처음에는 보이지 않던 문제점이 Figure를 통해 드러나고 그것을 수정하면서 더 나은 스토리를 만들어갑니다.

<iframe src="../assets/animations/ch05-scaffold-to-figure.html" title="애니메이션 5-1. 초안 골격에서 스크립트 일괄 갱신과 원고 삽입까지" loading="lazy" style="display:block;width:100%;height:546px;margin:1.5em 0 1em;border:0">

![애니메이션 5-1. 초안 골격에서 스크립트 일괄 갱신과 원고 삽입까지](../assets/animations/ch05-scaffold-to-figure.png)

</iframe>

모든 분석이 끝나기 전에도 완성된 Panel A와 B를 먼저 배치하고 Panel C와 D는 빈 자리로 둔 초안 골격(`v1`)을 세웁니다. 남은 분석이 끝나 네 패널이 채워지면(`v2`) `Figure1.R`의 색상 팔레트와 공통 `theme_paper()`를 고쳐 전체 스타일을 한 번에 통일하고(`v3`, `v4`) 완성된 Figure를 3000px 이상 고해상도 PNG와 현재형 `A–D` Legend로 원고 본문에 삽입합니다.

---

## Illustrator를 사용한 추가 편집

R 스크립트로 Figure의 기본 구조를 완성했다면 최종 단계는 **Adobe Illustrator**를 사용한 세밀한 편집입니다. Illustrator는 벡터 기반 편집 도구로 출판용 고품질 Figure를 만드는 데 필수적이며 손 스케치부터 스크립트 출력, Illustrator 편집, 용도별 파일 내보내기까지의 전체 제작 절차는 그림 5-6과 같습니다.

![두루마리 하나에 손 스케치, 스크립트 출력, Illustrator 편집본이 차례로 그려지고 끝이 둘로 갈라져 Word 원고와 저널 제출 파일로 이어지는 그림](../assets/figures/ch05_fig06_sketch_to_page.png)

**그림 5-6. 손 스케치에서 출판 파일까지.** 두루마리 한 장에서 같은 산점도와 막대그래프가 세 번 바뀝니다. 파란 볼펜 스케치로 구성을 잡고 스크립트로 데이터를 그린 뒤 Illustrator에서 색, 글자와 정렬을 맞춥니다. 완성한 Figure는 Word 원고에 넣는 PNG(가로 3000 px 이상)와 저널에 내는 PDF나 TIFF(300~600 dpi)로 두 번 내보냅니다. 청록색은 강조한 추세선과 가운데 막대입니다. 데이터는 모두 가상입니다.

1. **텍스트 통일**: `Select > Object > Text Objects`로 모든 텍스트를 선택해 폰트 크기를 통일합니다(보통 8–10 pt, 저널 가이드라인에 권장 크기가 명시되어 있다면 이를 따릅니다). 폰트는 Arial 또는 Helvetica를 사용하고 축 제목, 범례, panel label을 일관되게 유지합니다. 원고를 A4로 출력했을 때 글자를 충분히 읽을 수 있어야 합니다. Figure를 작성하는 여러분은 대부분 20–30대의 좋은 시력을 가졌지만 동료 평가를 하는 심사자는 노안이 있거나 작은 노트북 화면으로 Figure를 볼 수 있으므로 불필요한 여백을 줄이고 공간을 최대한 활용해 글자를 충분히 크게 표현합니다.
2. **색상 통일**: 같은 의미를 가진 요소는 같은 색상을 사용합니다(예: dnPTV는 항상 빨간색, dnMIS는 주황색, non-carrier는 초록색). Color picker로 RGB 값을 정확히 맞추고 자주 쓰는 색상은 Swatch 패널에 미리 저장해 둡니다. 색맹 친화적 색상 팔레트(ColorBrewer, viridis 패키지 권장)를 사용하고 흑백 인쇄 시에도 구분되는지 확인하며 Coblis나 Color Oracle 같은 색각 이상 시뮬레이터로 검증합니다.
3. **정렬과 여백**: 패널 간 여백을 균등하게 배치하고 `Align` 패널로 객체들을 정확히 정렬합니다. 텍스트를 여러 개 동시에 선택해 좌우 정렬을 한 번에 맞추며 Panel label(A, B, C, D)의 위치를 일관되게 유지합니다.
4. **파일 저장**: 수정 가능한 작업 원본은 `.ai` 형식으로 저장하고 최종 제출용은 `.pdf` 또는 `.tiff` 형식으로 내보냅니다. 해상도는 최소 300 dpi, 가능하면 600 dpi를 유지하며 색상 모드는 저널 규정에 따라 온라인용 RGB 또는 인쇄용 CMYK를 선택합니다.

### 실전 편집 팁

**Panel label 배치와 객체 일괄 편집**: 각 패널의 왼쪽 상단에 "A", "B", "C", "D"를 배치합니다. 폰트는 가능하면 Arial, 12 pt, Bold로 맞추고 본문, 축, 레이블 사이의 크기 규칙을 일관되게 유지합니다. 색상은 검은색으로 바꿉니다(ggplot은 기본값으로 회색을 쓰기도 합니다). 여백은 패널 테두리에서 5 mm 안쪽으로 잡되 여백은 완전히 감각적인 부분이라 자주 그려봐야 합니다. 일러스트레이터에서 여러 개의 같은 객체를 한 번에 편집할 때는 하나를 선택한 뒤 `Select > Same > Appearance`를 누르면 동일한 속성의 객체가 모두 선택됩니다.

**단일세포 분석 데이터와 R PDF 저장**: UMAP 플롯 같은 단일세포 분석 결과는 수천, 수만 개의 점이 벡터로 저장되어 Illustrator에서 파일을 열고 작업하기 매우 어렵습니다. 이런 경우 UMAP을 래스터화(rasterize)하거나 고해상도 이미지 파일(PNG, TIFF)로 변환해 삽입하면 효율적입니다. R에서 `ggsave()`로 PDF를 저장할 때는 글자가 개별 문자로 쪼개지지 않고 **단어 단위로 하나의 객체**가 되어야 Illustrator에서 편집하기 쉽습니다. 따라서 `ggsave("figure1.pdf", width = 8, height = 6, device = cairo_pdf)`처럼 `cairo_pdf` 장치를 지정해 저장합니다.

**심미적 감각과 동료 피드백**: Figure 작성에서 심미적인 부분은 매우 중요하지만 후천적으로 학습하기 어렵습니다. 우리 연구실에 미술관을 매주 가는 학생의 심미적 능력을 보고 저는 매일 놀랍니다... 이건 학습으로 잘 되지 않는 것 같습니다... 그래서 논문을 읽다가 예쁜 그림이 나오면 저장하고 수집해 두면 좋습니다. 그림을 그리면 동료에게 보여주고 서로 감상회를 하는 것도 도움이 됩니다. 종종 "나는 당신의 감성을 이해할 수 없어..."라는 솔직한 피드백이 돌아오기도 합니다.

---

## 원고 내 Figure 삽입과 Figure Legend 작성

학생의 피겨를 보고 이런 메일을 보낸 적이 있습니다.

> Figure에서 전달하려는 메세지가 무엇인가요? 3줄 요약해서 제게 보내주세요.

> 만약 3줄 요약과 매칭이 안되면 피겨를 다시 수정해주세요.

세 줄로 요약해 보내라면 A 패널은 산점도고 B 패널은 히트맵이고 C 패널은 박스플롯이라고 쓰는 학생도 있을 법합니다. 저도 그 정도는 보면 압니다... 제가 궁금한 것은 산점도의 어느 점을 보라는 건지, 히트맵에서 어느 줄이 재미있다는 건지, 그래서 박스플롯에서 어느 두 그룹을 비교했느냐입니다(그림 5-7). 학생이 원고를 보낼 때 그 세 줄을 메일에만 써 놓기엔 좀 아깝지 않습니까? 첫 줄은 Figure Legend의 제목으로 써 보고 나머지 두 줄을 Results에 넣어 봅시다. 그다음 워드 파일을 노트북에서 열어 보십시오. 정작 그 점 옆에 공들여 써 놓은 유전자 이름이 안 읽힙니다. 제발 글자 좀 크게 넣어 주시기 바랍니다.

![산점도의 점 하나, 히트맵의 줄 하나, 박스플롯의 두 그룹만 산호색이고 나머지는 회색인 그래프 세 개](../assets/figures/ch05_fig07_where_to_look.png)

**그림 5-7. 독자가 볼 곳을 짚은 그래프.** (a) 산점도의 점 하나. (b) 히트맵의 줄 하나. (c) 박스플롯에서 비교한 두 그룹. 산호색은 저자가 보여 주려는 데이터이고 회색은 나머지 데이터입니다. 히트맵은 칸이 진할수록 값이 큽니다. 세 줄 요약에는 산호색으로 짚은 내용을 씁니다. 데이터는 모두 가상입니다.

### Figure 파일 삽입 형식

논문을 Word로 작성할 때 Figure를 본문과 별도로 관리하는 경우도 많지만 우리 연구실에서는 저널 가이드라인에 "Figure를 본문 맨 뒤에 넣거나 별도 파일로 제출해야 한다"는 명시적 요구사항이 없다면 본문의 각 섹션 바로 뒤에 Figure를 삽입합니다. Figure는 PNG 또는 PDF 형태로 삽입할 수 있으나 **PDF 파일은 삽입하지 않습니다**. PDF 파일은 벡터 정보를 포함해 원고 파일을 매우 느리게 만들고 복잡한 그래프가 여러 개 들어가면 Word 파일 용량이 크게 늘어 편집 속도가 현저히 떨어집니다. 따라서 Illustrator에서 **3000 픽셀 이상의 고해상도 PNG 파일**로 내보낸 뒤 원고에 첨부해 출판 품질과 편집 속도를 함께 확보합니다(그림 5-6).

### Figure Legend의 역할

Figure Legend는 Figure 아래에 위치해 해당 Figure가 무엇을 보여주는지 설명하는 텍스트입니다. 좋은 Figure Legend는 독자가 본문을 읽지 않고도 Figure만으로 연구의 핵심 내용을 이해하도록 돕습니다. Legend는 Figure의 전체 메시지를 전달하는 제목 문장과 각 패널(A, B, C, D 등)에 대한 상세 설명으로 구성됩니다.

### Figure Legend 작성 형식

Word 문서에서 Figure legend는 다음과 같은 형식으로 작성합니다.

```
Figure 1. Intrafamilial deviation of social responsive scale from parents.
A) Correlation of social responsiveness scale (SRS) T-scores between offspring
and parents within families. The effect of de novo variants (DNVs) may be
underestimated when the offspring exhibit milder SRS severity but their parents
have lower-than-average SRS. B) Calculation of within-family standard deviation
(WFSD) for SRS in offspring from parents. WFSD is calculated by subtracting
the mean parental SRS T-score from the offspring's score and dividing by the
general population SD. C) SRS deviation distributions among genetic subgroups
in ASD cases, showing greater deviations in carriers of de novo protein-truncating
variant (dnPTV) and missense (dnMIS). D) SRS deviations stratified by gene
category: ASD-/DD-associated genes.
```

### Figure Legend 작성 원칙

1. **첫 문장은 Figure 전체의 메시지(Bold)**: "**Figure 1. Intrafamilial deviation of social responsive scale from parents.**"처럼 Figure가 전달하는 핵심 메시지를 간결하게 요약하고 Bold 처리해 Figure 번호와 제목을 명확히 구분합니다.
2. **각 패널 설명은 알파벳 순서로 작성**: 좌에서 우로, 상에서 하로 읽는 순서에 맞춰 **(A)**, **(B)** 순으로 각 패널의 데이터, 분석 방법, 주요 결과를 설명합니다.
3. **현재형 시제 사용**: Results 섹션은 과거형을 쓰지만 Figure는 지금 독자가 보고 있는 객관적 정보이므로 현재형으로 기술합니다.
   - 현재형 예: "WFSD is calculated by..."
   - 과거형 비권장 예: "WFSD was calculated by..."
4. **약어는 처음 나올 때 정의**: 본문에서 이미 정의했더라도 Figure Legend에서 처음 등장하면 "Social responsiveness scale (SRS)", "Within-family standard deviation (WFSD)"처럼 다시 정의합니다.
5. **통계 정보 포함(필요시)**: "Error bars represent standard error of the mean.", "P < 0.05, P < 0.01 (Student's t-test)", "\*P < 0.05, \*\*P < 0.01, \*\*\*P < 0.001"처럼 어떤 통계 검정을 썼고 별표가 몇 개일 때 P값이 얼마보다 작은지를 명시합니다.
6. **샘플 크기 명시(중요한 경우)**: 표본 크기 표기 예("n = 50 per group", "Error bars represent SEM from three independent experiments")처럼 각 조건별 샘플 수(n)를 Figure Legend나 본문에 반드시 명시하고 반복 실험 횟수와 통계 단위(biological replicate와 technical replicate)를 구분해 적습니다.
7. **저널 가이드라인 확인**: 저널마다 Figure Legend의 길이 제한, 약어 표기, 통계 기호 표기와 제출 위치(본문 포함 또는 별도 파일) 규정이 다르므로 투고 전에 반드시 Author Guidelines를 확인합니다.

---

## Figure 작성의 마무리

Figure는 논문의 얼굴입니다. 독자는 본문을 읽기 전에 Figure부터 봅니다. 리뷰어도, 에디터도, 수년 후 당신의 논문을 찾는 연구자도 마찬가지입니다. **Figure만 봐도 연구의 이야기가 전달되어야 합니다.** 좋은 Figure는 한 번에 완성되지 않습니다. 손으로 먼저 스케치하고 R이나 Python으로 플롯을 그린 뒤 Illustrator로 다듬고 동료와 지도교수로부터 피드백을 받으며 수십 번 수정합니다. 이 과정을 반복하다 보면 어느 순간 Figure가 스스로 말하기 시작합니다. 그때부터는 글이 Figure를 설명하는 것이 아니라 Figure가 글의 논리를 이끄는 단계가 됩니다.
