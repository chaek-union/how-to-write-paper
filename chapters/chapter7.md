# 7장. Results 문장 작성과 정량 보고

구조를 탄탄하게 짠 Results라도 개별 문장이 모호하면 발견이 독자에게 제대로 전달되지 않습니다. 실제 우리 연구실 학생들이 작성한 논문 초고에 남겼던 코멘트를 바탕으로, 문단 간 연결부터 AI 초안의 다듬기, 자주 나오는 문장 실수, 정량 보고의 기준까지 문장 단위의 작성 기술을 정리합니다.

---

## Results 문단의 유기적 연결 구조

Results의 한 섹션은 보통 3~4개 문단으로 구성하며 앞 문단의 발견이 자연스럽게 다음 문단의 질문을 이끌어 내도록 잇습니다. Exp Mol Med에 발표한 우리 연구실의 뇌발달 싱글셀 논문([Kim et al. 2024c](https://doi.org/10.1038/s12276-024-01328-6)) 가운데 "Cellular landscape of neurodevelopmental disorder genes in early neuronal lineages" 절을 보면 큰 그림에서 세부 계통으로 좁혀 들어가는 흐름이 뚜렷합니다.

문단 1에서는 어떤 질환 위험 유전자가 어떤 세포 유형에서 enriched되어 있는지 큰 그림을 제시합니다.

```
Over the past decade, large-scale genomic studies have identified risk genes
associated with neurological disorders... We prioritized 14 sets of genes
previously reported to be associated with neurological disorders... Consequently,
distinct patterns of gene enrichment were detected in a cell type-specific manner.
```

문단 2에서는 문단 1에서 확인한 "cell type-specific" 패턴에서 한 단계 더 들어가, 세포가 분화하는 **궤적(trajectory)** 상에서 위험 유전자가 어떻게 발현되는지 분석합니다.

```
We further investigated the cellular lineages underlying the neuronal clusters
and the lineage-specific patterns of neurodevelopmental disorder risk genes.
The pseudotime trajectory built on cellular identity reflected the clustering
patterns of cells differentiating from radial glia to neuroblasts, eventually
committing to mature neurons...
```

문단 3~5에서는 각 lineage로 범위를 좁혀 어떤 위험 유전자가 어느 발달 시점에 어떤 biological pathway와 함께 발현되는지를 구체적으로 서술합니다.

Lineage 1 (excitatory neurons):
```
Lineage 1 represents a differentiation trajectory from radial glia to excitatory
neurons... Among the autism risk genes, those involved in transcriptional
regulation, such as RNASE1 and TCF7L2, are predominantly expressed in the early
stages of this lineage...
```

Lineages 2 & 3 (inhibitory neurons):
```
Lineages 2 and 3 represented the differentiation trajectory from radial glia
to inhibitory neurons, diverging into MGE-derived (C20) and CGE-derived (C23)
neurons...
```

이 절은 세 단계의 논리적 흐름으로 좁혀 들어갑니다. 첫째, 큰 그림에서 어떤 cell type에서 risk genes가 enriched되는지를 보여 줍니다. 둘째, 중간 그림에서 이 cell type들이 어떤 lineage를 따라 분화하는지를 확인합니다. 셋째, 세부 그림에서 각 lineage마다 어느 시점에 어떤 유전자가 어떤 pathway와 함께 발현되는지를 밝힙니다. 각 문단의 첫 문장("We prioritized 14 sets of genes..." → "We **further** investigated the cellular lineages..." → "Lineage 1 **represents**..." → "**Like lineage 1**, lineages 2 and 3 presented...")을 이어 읽어 보면 "Further"나 "Like" 같은 연결어에 기대지 않아도 앞 문단이 열어 둔 질문에 다음 문단이 더 깊은 분석으로 답하는 구조임을 알 수 있습니다(그림 7-1).

![발달 중인 뇌에서 세포 무리, 갈라지는 세 계통, 시기별 발현 곡선으로 세 번 확대해 들어가는 그림](../assets/figures/ch07_fig01_zoom_into_lineages.png)

**그림 7-1. 세 번 확대하는 Results 한 절.** [Kim et al. 2024c](https://doi.org/10.1038/s12276-024-01328-6)의 다섯 문단을 렌즈 세 개로 그렸습니다. 황색 빛은 앞 렌즈에서 고른 곳을 다음 렌즈가 확대한다는 뜻입니다. 첫 렌즈의 산호색은 위험 유전자가 많이 발현된 세포 유형이고 회색은 나머지 세포입니다. 둘째 렌즈의 산호색은 excitatory neuron으로 가는 Lineage 1, 남색은 inhibitory neuron으로 가는 Lineage 2와 3입니다. 셋째 렌즈의 세 곡선은 발달 시기마다 다른 유전자가 발현된다는 뜻입니다. 세포의 배열과 곡선은 약도입니다.

---

## AI를 활용한 Results 섹션 작성 절차

불과 수년 전만 하더라도 논문을 쓴다는 일은 매우 어려웠습니다. 영어로 글쓰기를 해야 하기도 했고 과학 글쓰기 형식까지 익혀야 했기 때문입니다. 요즘은 챗지피티, 클로드 같은 AI 툴이 나와서 영작의 난이도를 많이 낮추었습니다. 처음 논문을 쓰는 학생들도 AI 도구를 단계적으로 활용하면 초안 작성 부담을 크게 줄일 수 있습니다.

### 1단계: 문단 구조 설계 (3~4개 문단)

먼저 한 섹션 안에 몇 개의 문단을 배치할지 구상합니다. 보통 3~4개 문단이 적당하며 처음부터 완벽한 설계를 세우려 애쓰지 않아도 됩니다. 예를 들어 뇌발달 싱글셀 섹션이라면 문단 1은 Risk genes의 cell type-specific enrichment, 문단 2는 Pseudotime trajectory 전체 패턴, 문단 3은 Lineage 1 상세 분석, 문단 4는 Lineages 2 & 3 비교 분석으로 자리를 잡습니다.

### 2단계: 각 문단의 핵심 결과 나열 (4~5개)

각 문단에 들어갈 주요 결과를 논리적 순서로 4~5개 적습니다. 처음 논문을 쓰는 학생들은 문장 간 연결에 과도하게 많은 시간을 쓰곤 하는데 이 단계에서는 완전한 영문 문장보다 핵심 결과와 수치를 빠짐없이 적는 데 집중합니다. 문장 사이의 매끄러운 연결은 AI 툴에 맡기고 나열한 포인트를 건넨 뒤 "논리적으로 연결이 안 되는 게 있어?"라고 물어 흐름을 점검할 수도 있습니다. 문단 3의 핵심 포인트 예시는 다음과 같습니다.

```
- Lineage 1은 radial glia에서 excitatory neuron으로 분화
- NEUROD6이 neuroblast에서 일시적으로 발현
- Autism risk genes (RNASE1, TCF7L2) early stage에 발현
- Developmental delay genes는 다른 시점에 peak (RAB14, MYCN later, FOXP2 postnatal)
- Wnt signaling pathway enriched (FDR = 4.79 × 10−2)
```

이렇게 네 문단의 포인트를 모으면 한 섹션에 대략 12개에서 20개의 핵심 항목이 정리됩니다.

### 3단계: AI로 문장 생성 및 인간 검토

정리한 포인트를 AI 툴에 입력해 Results 초안 문단을 생성합니다.

```
Prompt 예시:
"아래 결과들을 바탕으로 논문 Results 섹션의 한 문단을 작성해주세요:
- Lineage 1은 radial glia에서 excitatory neuron으로 분화
- NEUROD6이 neuroblast에서 일시적으로 발현
- Autism risk genes (RNASE1, TCF7L2) early stage에 발현
..."
```

생성된 문단이 논리적으로 맞는지, 의도한 대로 결과가 제시되었는지 여러 번 읽어 보고 고치는 단계에는 반드시 연구자 본인이 개입합니다. 어쩌면 이 검토 작업이 가장 많은 시간이 걸릴지도 모릅니다. 처음 논문을 쓰는 학생에게는 어떤 글이 좋은 글인지 가려내는 일 자체가 어렵습니다. 마치 학생은 처음 농작물을 얻어본 농부와 같습니다. 본인이 수확한 것이 좋은 작물인지 아닌지 판별하는 안목을 키워야 하며 이 안목에는 왕도가 없습니다. 실제 학생 초고에서 가장 자주 마주치는 AI 문장의 문제는 결과를 서술하면서 해석을 덧붙이는 습관입니다. 아래 잘못된 예처럼 "suggesting its critical role..." 이하의 해석 구절은 Discussion으로 옮기고 Results에는 관찰한 사실만 남깁니다.

잘못된 예:
```
FOXP2 was highly expressed at the end of the lineage, particularly in the
postnatal stage, suggesting its critical role in late neuronal maturation
and potentially contributing to autism pathogenesis through disruption of
synaptic function.
```

올바른 예:
```
FOXP2 was highly expressed at the end of the lineage, particularly in the
postnatal stage.
```

물론 출판 논문에서도 문장 뒤에 ", suggesting ~" 형태로 짧게 의미를 붙이는 경우가 종종 있습니다. 그러나 AI 툴은 이 습관을 과도하게 반복해 Results 문단의 속도감을 떨어뜨리고 부수적인 해석으로 지면을 채워 버립니다. 또 한 가지 GPT에서 자주 나타나는 패턴은 Results 섹션 말미에 종합 요약 문단을 자동으로 붙이는 습관입니다.

```
Collectively, these results demonstrate that essential biological processes
are dynamically regulated throughout neurodevelopment, highlighting the
temporal specificity of differentiation.
```

```
Collectively, these results demonstrate that a foundation model trained and
fine-tuned using the atlas enables the prediction of meaningful biological
representations of gene perturbations, positioning it as a powerful
resource for dissecting the functional consequences of genetic perturbations
associated with NDDs.
```

이런 종합적 해석은 Discussion에 속하며 Results는 마지막 관찰 결과를 제시하고 담백하게 끝냅니다. 글쓰기 취향에 따라 요약 문장을 두는 저자도 있지만 해석과 총론은 Discussion에 모으고 Results에서는 데이터 자체가 말하게 쓰기를 권합니다. 또 한 가지 주의할 점은 AI 문장이 종종 결과를 과장하거나 모호한 표현으로 그럴듯하게 포장한다는 점입니다. 특히 Results 프롬프트를 넣을 때는 정량 지표와 정확한 구성요소를 가능한 한 모두 적고 출력문을 읽으며 모호한 표현이 섞이지 않았는지 살핍니다. 다른 AI 모델에 초안을 넣어 "이거 쟤네가 한 건데, 혹시 모호하게 쓰인 문장이나 그럴듯하게 보이는 문장이 있어? 구체적인 정보를 얻을 수 있어? 혹시 그런 부분이 있으면 지적해 봐"라고 교차 점검을 시키는 방법도 유용합니다.

<iframe src="../assets/animations/ch07-ai-results-draft-prune.html" title="애니메이션 7-1. AI Results 초안의 과장 삭제와 Discussion 분리" loading="lazy" style="display:block;width:100%;height:546px;margin:1.5em 0 1em;border:0">

![애니메이션 7-1. AI Results 초안의 과장 삭제와 Discussion 분리](../assets/animations/ch07-ai-results-draft-prune.png)

</iframe>

연구자가 네 가지 정량 메모를 넘기면 AI 에이전트가 영문 Results 초안을 빠르게 작성합니다. 이어 연구자 검수 단계에서 `Notably`와 `Surprisingly` 같은 과장 부사를 지우고 AI가 덧붙인 해석 절과 상투적 총론 문단을 `Discussion` 시트로 옮긴 뒤 `FDR`, `RR`, 표본 수(`n`) 같은 정량 근거를 채워 간결한 Results 최종본을 완성합니다.

학생이 자기 원고를 다시 읽을 때 해 봤으면 해서 내준 숙제가 있습니다. 본인이 동의하지 않는 문장 3개, 과장됐다고 생각하는 문장 3개, 수치를 더 정확하게 써야겠다고 생각하는 문장 3개를 골라 오라는 것이었습니다. 본인이 쓴 논문에서 본인이 동의하지 않는 문장을 골라 오라니 무슨 해괴한 숙제인가 싶을 것입니다. 여러분이 썼던 문장을 AI가 고치고 공동저자가 고치고 또 제가 고쳤습니다. 한 달 전에는 맞는 말이었는데 어제 분석을 다시 하고 보니 틀린 얘기일 수도 있습니다. 저라면 제가 마지막으로 손댄 문장부터 한번 읽어 보겠습니다.

---

## Results 문장 작성에서 자주 하는 실수

학생의 원고에 제가 남긴 코멘트입니다.

> 몇개 변이이기에 적은건가요? 각 조건에서 몇개 변이를 썼는지를 찾을수 없습니다...

적다고 하면 도대체 몇 개를 상상합니까? 저는 서너 개를 생각했는데 학생은 300개를 생각했을 수도 있습니다. 똑같이 300개를 가지고도 원래 300만 개가 있었는데 300개만 남았다면 적게 느껴집니다(그림 7-2(a)). 그런데 다른 조건에서는 3개밖에 없었다면 300개는 굉장히 많습니다(그림 7-2(b)). 학생이 few를 a few로 바꿔서 원고를 다시 보내 줘도 제 궁금증은 여전히 풀리지 않습니다. 차라리 두 조건에서 변이가 각각 3개와 300개였다고 적어 주면 제가 알아서 놀라겠습니다.

![300만 개를 나타낸 넓은 회색 사각형 속의 작은 점과 점 3개 옆에 모인 점 300개를 비교한 그림](../assets/figures/ch07_fig02_how_few_is_few.png)

**그림 7-2. 무엇과 비교한 300개인가.** 산호색은 두 패널 모두 변이 300개입니다. (a) 회색 사각형의 넓이를 300만 개로 놓으면 300개의 넓이는 원 안의 작은 점과 같습니다. (b) 점 하나가 변이 하나입니다. 남색 점은 다른 조건에서 찾은 3개입니다. 개수는 본문의 가상 예입니다.

### 핵심 결과의 문장 분산 방지

하나의 핵심 발견은 하나의 명확한 문장으로 전달할 때 훨씬 잘 읽힙니다. Genome Medicine에 발표한 자폐 유전체 논문([Kim et al. 2024a](https://doi.org/10.1186/s13073-024-01385-6))을 작성할 때 학생에게 다음과 같은 코멘트를 남겼습니다.

> "여기도 매번 반복되는 습관인데, 중요한 결과를 너무 여러 문장에 나눠서 씁니다. 너무 헷갈려요..."

> "바로 직전 문장에서 attention issue와 genetic association 이야기를 하는데 왜 갑자기 여기서 ADHD-like phenotypes이 나오는거죠... 문장이 이해가 안됩니다.."

학생에게 남긴 코멘트를 바탕으로 문장을 만들어 보았습니다. 비교를 위해 넣은 통계값은 가상의 수치입니다.

잘못된 예:
```
Previous studies showed attention deficits. Genetic associations were found.
ADHD-like phenotypes were observed in siblings.
```

올바른 예:
```
Siblings of autistic individuals showed ADHD-like phenotypes, including
attention deficits that were genetically associated with polygenic burden
(β = 0.23, p = 0.003).
```

단, 한 문장에 관련 없는 여러 내용을 억지로 우겨넣지는 않습니다. 하나의 핵심 발견과 이를 뒷받침하는 직접 근거를 한 문장에 깔끔히 묶습니다.

### 과도한 세부 묘사 습관 (MBTI S와 ST 유형)

MBTI가 S인 학생들은 분석하면서 관찰한 모든 디테일을 빠짐없이 적으려는 실수를 자주 합니다. 실제로 한 학생에게 이런 코멘트를 남겼습니다.

> "처음 논문을 쓰다보면, 학생처럼 MBTI가 S인 친구들이 자주 하는 실수가, 분석하며 관찰한 모든 것을 다 적는 것인데요. 범죄 스릴러 드라마라고 생각해볼게요. 여기선 범행 → 사건 수사 → 전투씬 → 사건 해결 만 있으면 되겠죠? 사건 수사하면서 방문한 음식점의 역사를 소개한다든지, 메뉴를 소개한다든지 하는 이야기는 안 해도 됩니다. 이건 맛집 탐방 유튜브가 아니니까요. 논문도 마찬가지에요. 이 섹션에서 전하고 싶은 1가지 메시지가 무엇인가요? 그것만 생각하며 쓰면 됩니다."

각 섹션과 문단의 핵심 메시지 하나에 집중하고 그 메시지를 전달하는 데 필요한 최소한의 정보만 남깁니다(그림 7-3(a)). 앞서 본 [Kim et al. 2024c](https://doi.org/10.1038/s12276-024-01328-6)의 "Cellular landscape of neurodevelopmental disorder genes in early neuronal lineages" 절 역시 네 문단(문단 1: 특정 cell type에서의 risk genes enrichment, 문단 2: 발달 단계에 따른 neuronal lineages 분기, 문단 3: excitatory neuron 계통인 Lineage 1의 시기별 패턴, 문단 4: inhibitory neuron 계통인 Lineages 2 & 3의 특징과 비교)으로 핵심만 남기고 불필요한 관찰은 모두 덜어 냈습니다.

### 안드로메다로 벗어나는 문장 전개 (MBTI NP 유형)

반대로 일부 학생은 문장을 전개하다가 우주 밖으로 나가 버립니다. A > B > C > D 순서로 전개해야 하는데 A > B > B' > B'' > Z (응???) > 가 (응?? 응??)로 흘러가 버리는 경우입니다(그림 7-3(b)). 호기심이 많고 생각이 풍부한 학생일수록 사실을 순차적으로 전달해야 하는 Results 글쓰기에서 새로운 활로를 열어 버리고 Z까지 가고 나면 다시 본론으로 돌아오기가 어렵습니다. 본인이 이런 유형이라면 세 단계로 작업을 통제해 봅시다.

![사건을 수사하던 형사가 샛길로 빠져 음식점에 들르는 장면과 B에서 벗어난 우주 비행사가 안드로메다로 떠가는 장면](../assets/figures/ch07_fig03_two_detours.png)

**그림 7-3. 본론에서 벗어나는 두 가지 길.** 남색 점은 순서대로 써야 할 내용이고 황색은 벗어난 길입니다. (a) 사건을 수사하다가 방문한 음식점의 역사와 메뉴까지 적는 S 유형. (b) A에서 B로 갔다가 C에 이르지 못하고 B′, B″, Z, 가를 지나 안드로메다로 가는 NP 유형. 두 장면 모두 본문의 비유입니다.

1. 논문을 쓰기 전에 작성할 아이템(피겨, 테이블, 데이터)을 먼저 마련합니다.
2. 인터넷을 끕니다. 인터넷을 끕니다. 인터넷을 끕니다 → 호기심에 의한 검색을 원천 차단합니다.
3. 논문을 작성합니다. 완벽하지 않고 마음에 들지 않을 것입니다. 그러나 과거의 여러분보다 훨씬 빠른 속도로 글을 쓸 것입니다. 확신합니다.

### 적절한 문장 길이와 정보 밀도

하나의 주요 결과는 하나의 명확한 문장으로 표현합니다. 아래 문장은 여성 자폐 아동에서 de novo PTV가 더 자주 관찰된다는 하나의 핵심 발견을 세 코호트의 정량 수치와 그림 인용까지 담아 효율적으로 제시합니다.

```
In children with autism, de novo PTVs were observed more frequently in females
than males in Korean cohort (RR = 2.0; P = 0.11), SSC (RR = 1.8; P = 1.1 × 10−2),
and SPARK (RR = 1.2; P = 0.32) (Fig. 2C).
```

### 분석명과 도구명 주어 배제

학부생에게 글쓰기를 가르칠 때도 자주 보이는 실수가 분석 기법이나 소프트웨어 이름을 문장 주어로 세우는 습관입니다.

피해야 할 표현:
- "Heatmap analysis revealed..."
- "The volcano plot showed..." (Figure legend에서는 쓸 수 있으나 Results 본문 문장으로는 부적절합니다.)
- "GO analysis demonstrated..."
- "Our differential expression analysis found..."
- "The Seurat analysis showed..." (Seurat은 싱글셀 분석 툴입니다.)

발견을 주어로 바꾼 표현:
- "Gene expression differed significantly between..."
- "Among 500 genes tested, 45 showed..."
- "Enriched pathways included synaptic transmission and..."

Seurat, DESeq2, GSEA 같은 도구 이름은 Methods에 적습니다. 본인이 Seurat 도구의 개발자라면 주어로 써도 되겠지만 그런 게 아니지 않습니까? Results에서는 발견한 생물학적 사실만 간결하게 전달합니다.

### 과도한 부사와 수사적 표현 제거

처음 논문을 쓰는 학생들은 너무 자주 놀라고 너무 자주 주목합니다.... 학생 초고를 읽다 보면 GPT가 생성한 듯한 "Altogether", "Together", "Notably", "Surprisingly" 같은 부사어가 문장마다 붙어 있습니다. 실제로 한 학생의 논문에서 삭제 표시한 표현들입니다.

- "Altogether, the Core and Extended Atlas constitute..."
- "Together, these findings demonstrate..."
- "Notably, both OligoEUR and OligoEAS exhibited..."
- "Surprisingly, these models achieved..."
- "In particular, telencephalic neurons exhibited..."
- "Furthermore, the NOCAP contains..."

이런 부사어는 없어도 문장의 뜻이 그대로 전달됩니다.

수정 전:
```
Altogether, the Core and Extended Atlas constitute a comprehensive NOCAP
annotated across hierarchical cell-type levels, designed to provide a robust
and integrated atlas, providing the foundation for all subsequent analyses.
```

수정 후:
```
The Core and Extended Atlas constitute a comprehensive NOCAP annotated across
hierarchical cell-type levels (Figure 1E).
```

"Notably"나 "Surprisingly"를 빼도 결과 자체가 놀라움을 전달합니다. 한국 학생들은 평소 말투 습관 때문에 영어 논문에서도 부사를 많이 넣는 편입니다. 한 학생 논문에 남겼던 코멘트를 그대로 옮깁니다.

> "[중요] 여기서부터 연결어와 부사, 불필요한 수사들을 삭제했습니다. 제가 삭제한 부분을 읽어보고, 의미가 제대로 전달되는지 확인해주세요. 왜 이 정도는 생략해도 되냐면, '결과(숫자)'를 보여주기 때문입니다. 만약 읽었을 때 속도감 있게 잘 읽혔는데, 뭔가 부족하다고 느껴지면, '결과(숫자)'를 더 보여주세요."

불필요한 수사를 걷어 내고 나면 정작 **정량적 결과(숫자)**가 비어 있음을 깨닫게 되고 그때 빠진 숫자를 채워 넣으면 문장이 단단해집니다.

### 과정 중심 동사 배제

과정 중심 동사인 "established", "optimized", "benchmarked"도 Results에서는 최소화합니다. 아래 첫 문장은 Methods에 들어가야 할 절차 설명이고 Results에는 두 번째 문장처럼 결과만 남깁니다.

Methods에 해당하는 문장:
```
To optimize the Core Atlas integration, we benchmarked batch correction methods
using established evaluation metrics, effectively minimizing batch effects while
preserving biological variation.
```

Results에 적합한 문장:
```
The Core Atlas resulted in approximately 1.4 million high-quality cells
(Figure S1B).
```

### 순환 구조 문장의 회피

흔히 '펀쿨섹좌' 화법이라 부르는 순환 구조 문장도 초고에서 자주 등장합니다.

```
To find differentially expressed genes, we performed differential expression
analysis. As a result, we observed differentially expressed genes between
groups.
```

이 문장은 첫째로 "To find A"로 목적을 열면서 둘째로 A를 찾기 위한 분석인 "we performed B"를 적고 셋째로 결국 A를 찾았다는 "we observed A"로 닫습니다. Differential expression analysis를 하면 당연히 differentially expressed genes를 찾습니다. "To find A, we did B. We found A"라는 빈 틀을 버리고 바로 "We found A"나 "A differed/showed/exhibited"로 발견을 직설적으로 씁니다.

### 학술 문장에서의 축약형 금지

Academic writing에서는 축약형(contractions)을 쓰지 않습니다.

> "Academic writing에선 줄임말을 쓰지 않습니다..."

축약형과 정식 표기의 구분은 다음과 같습니다.
- 부정 축약형 풀어쓰기: can't → cannot, don't → do not, isn't → is not, doesn't → does not
- 주어와 동사 축약형 풀어쓰기: it's → it is

여기서 피해야 할 "줄임말"은 isn't나 doesn't 같은 축약형(contractions)이며 DNA, RNA, PCA, GSEA, GO 같은 표준 전문 약어(acronyms)는 당연히 사용합니다.

### 단어 선택의 정확성

Results와 Discussion은 문장의 역할이 다르므로 사용하는 동사도 표 7-1처럼 구분합니다.

**표 7-1. Results와 Discussion에 적합한 동사 선택.**

| 섹션 | 용도 | 적합한 동사 |
|---|---|---|
| Results | 발견 제시 | showed, demonstrated, revealed |
| Results | 약한 시사 | indicated, suggested |
| Results | 차이와 변화 | differed, increased, decreased |
| Results | 평가와 검정 | assessed, evaluated, examined, tested |
| Discussion | 추측과 가설 | speculate, hypothesize |
| Discussion | 의미 해석 | implies, suggests |
| Discussion | 가능성 유보 | may, might, could |

추측에 가까운 강한 단어를 Results에 넣은 학생에게 다음과 같이 피드백했습니다.

> "잘 쓰지 않는 말... 추측하는 것보다 assess, evaluate, investigate 등 이런 평가한 단어를 쓰는 게 좋습니다. 추측은 너무 강한 말이에요."

### 수동태와 능동태의 선택

Results에서 우리가 직접 수행한 분석과 발견은 "We performed", "We found", "We observed" 같은 능동태로 쓰면 자연스럽습니다. 우리가 찾고 실험한 사실을 말할 때 억지로 수동태를 고집할 이유가 없습니다. 반면 다른 연구자가 밝힌 기존 결과를 언급할 때는 저자 이름을 주어로 쓰기보다 현상이나 결과를 주어로 둔 수동태 문장을 씁니다. 물론 문체 선호는 연구자마다 다를 수 있지만 우리 연구실에서는 아래처럼 우리 발견과 선행 연구를 구분해 씁니다.

우리 분석과 발견 (능동태):
```
We examined 500 samples...
We conducted a quality control assessment for the WGS datasets...
We identified three distinct neuronal lineages...
```

객관적 현상 및 절차 서술 (수동태):
```
Samples were clustered into three groups...
Genes were annotated using...
Risk genes for neurodevelopmental disorders, including autism, developmental
delay, and epilepsy, are predominantly expressed in neuronal cell types.
```

선행 연구 인용 (수동태):
```
It was previously reported that... [1]
De novo variants in autism have been shown to disrupt neuronal genes... [5]
```

### 인용(Citation)의 적절한 사용

다른 연구의 결과를 언급할 때는 예외 없이 인용을 붙입니다. 학생의 초고를 검토할 때도 "Previous studies 나 finding이 들어가면 citation이 있어야 해요.", "Reference??" 같은 코멘트를 여러 번 남겼습니다.

인용이 빠진 잘못된 예:
```
As previously documented, DNV genes were associated with transcriptional
regulation and synaptic transmission.
```

인용을 갖춘 올바른 예:
```
As previously documented, DNV genes were associated with transcriptional
regulation and synaptic transmission [2, 16, 21].
```

```
The autism and developmental delay risk genes were considerably enriched in
both excitatory and inhibitory neuronal cell types, which is consistent with
previous findings [24-26].
```

```
De novo variants in autism disrupt neuronal genes that are overexpressed in
the prefrontal cortex during the mid-fetal period [5], indicating that risk
perturbation at the molecular level precedes its clinical onset [6].
```

아울러 문장을 읽는 독자가 본인의 새로운 발견인지, 기존 연구의 재확인인지 바로 구분할 수 있게 표현을 나눕니다. 새로운 발견은 "We identified three distinct lineages that diverged from radial glia and gave rise to excitatory and inhibitory neurons."처럼 단정적으로 적고 기존 연구의 재확인은 "Consistent with previous reports [23], we observed enrichment in synaptic genes."처럼 선행 보고와 연결합니다. 인용 형식 역시 투고 저널의 Author guideline을 확인해 한 논문 안에서 일관되게 통일합니다. 저널에 따라 위첨자(`text²,³,⁴`), 괄호 번호(`text [2, 3, 4]`), 저자-연도(`text (Smith et al., 2020)`) 형식이 다르며 [Kim et al. 2024a](https://doi.org/10.1186/s13073-024-01385-6)는 논문 전체에서 괄호 번호 `[숫자]` 형식을 일관되게 유지했습니다.

---

## Results 정량 보고의 필수 요소

문장 수준에서 흔히 나오는 실수를 바로잡았다면 이제 모든 Results 문장이 빠뜨리지 말아야 할 정량 보고 요소를 점검합니다. 앞에서 읽은 RR 문장 하나에서 비교 대상, 방향, 효과 크기, 유의확률과 인용한 Figure를 찾아 그래프 위에 놓으면 그림 7-4와 같습니다.

![세 코호트의 상대 위험도를 가로축에 점으로 찍고 방향과 유의확률, 인용한 Figure를 표시한 그래프](../assets/figures/ch07_fig04_sentence_on_a_plot.png)

**그림 7-4. 그래프로 옮긴 Results 한 문장.** [Kim et al. 2024a](https://doi.org/10.1186/s13073-024-01385-6)의 문장에 적힌 값만으로 그렸습니다. 가로축은 자폐 아동의 de novo PTV(protein-truncating variant) 빈도를 여아 대 남아로 비교한 상대 위험도(RR)이고 로그 척도입니다. 점선은 두 성별이 같은 1이고 분홍 바탕은 여아에서 더 잦은 쪽입니다. 산호색 막대의 길이는 1에서 떨어진 효과 크기입니다. 산호색 점은 P < 0.05인 SSC이고 흰 점은 P가 0.05보다 큰 두 코호트입니다. 이 문장에는 표본 수, 검정 방법과 신뢰구간이 없어 본문에서 따로 찾아야 합니다.

### 구체적 통계값 제시

구체적인 수치 없이 "significantly enriched"나 "significantly higher"라고만 쓰지 않습니다. 효과 크기, p-value, 통계 검정, 표본 수를 함께 적어야 독자가 결과의 크기를 판단할 수 있습니다.

잘못된 예:
```
Gene expression was significantly higher in cases than controls.
```

올바른 예:
```
Gene expression was significantly higher in cases than controls (fold change = 2.3,
p = 0.001, t-test, two-sided, n = 500).
```

[Kim et al. 2024a](https://doi.org/10.1186/s13073-024-01385-6)에서도 "twofold higher", "seven out of nine", "five out of seven"처럼 구체적인 배수와 비율을 문장 안에 직접 적었습니다.

```
In line with previous findings [58], we observed an average twofold higher
proportion of individuals with a de novo PTV among autism cases with ID compared
to those without ID in both females and males (Fig. 3A; Additional file 6: Table S5).
```

```
Male siblings had significantly higher scores for seven out of nine clinical
phenotypes related to autism core symptoms (total symptom severity, social
communication and restricted interest and repetitive behaviors) and significantly
lower scores for five out of seven cognitive/adaptive behaviors than female
siblings (Fig. 5C; Additional file 8: Table S7).
```

실제 학생 초고에서도 정량값이 빠진 문장에 이런 피드백을 남겼습니다.

> "그리고 특정 pathway가 어느 시점에 x fold 만큼 올라갔고 내려갔는지 등등에 대한 정량적인 값이 있어야 할 것 같아요. 예를들어서, (Figure 1B). In particular, [pathway name] were significantly increased in [group] (XX fold, p=XXX, t-test, two-sided). 이런식으로 넣어야 합니다."

### 유효숫자 통일

유효숫자 규정은 저널마다 다르지만 한 논문 안에서는 기준을 하나로 통일합니다. 일반적으로는 다음과 같은 자릿수를 맞춥니다.

- P-value: 소수점 2~3자리 (p = 0.001 또는 p = 1.1 × 10−2)
- Effect size와 fold change: 소수점 1~2자리 (RR = 2.0, fold change = 2.3)
- 백분율: 정수 또는 소수점 1자리 (65%, 5.6%)

### 샘플 수 표기

통계 분석 결과를 제시할 때는 항상 각 집단의 샘플 수를 함께 적습니다. 학생 논문에도 "샘플 수가 많은 순서대로 상위 5개 region과 샘플수 n=XX로 표시"라는 코멘트를 자주 남깁니다.

```
We analyzed samples from the top 5 brain regions by sample size (cortex: n=342,
hippocampus: n=198, cerebellum: n=156, striatum: n=89, midbrain: n=67).
```

[Kim et al. 2024a](https://doi.org/10.1186/s13073-024-01385-6) 역시 가족 수, 전체 개인 수, 자폐 아동과 형제자매의 성별 분포까지 모든 집단의 샘플 수를 빠짐없이 적었습니다.

```
The Korean autism WGS data consists of 673 families of total 2,255 individuals,
encompassing 21 multiplex families with more than two autistic children.
```

```
Of the 696 individuals with autism, 590 were males and 106 were females
(5.6 male-to-female ratio). Siblings included 90 male and 123 female individuals
(0.74 male-to-female ratio).
```

### 비교 표현의 정량적 근거 제시

비교 표현인 "higher", "lower", "enriched"를 쓸 때는 유전자 개수와 보정 p-value 같은 정량적 근거를 반드시 덧붙입니다.

잘못된 예:
```
Oligogenic genes showed enrichment in synaptic transmission, comparable to
DNV genes.
```

올바른 예:
```
Oligogenic genes showed enrichment in synaptic transmission (GO:0007268, 23 genes,
adjusted p = 0.002), comparable to DNV genes (GO:0007268, 31 genes,
adjusted p = 0.001).
```

### 사용한 통계 검정 방법 표기

어떤 통계 검정을 적용했는지도 저널 가이드라인에 맞추어 결과 괄호 안에 적습니다.

```
Groups differed significantly (p = 0.003, t-test, two-sided).
```

```
Proportions were compared using Fisher's exact test (p = 0.012).
```

```
We performed permutation testing (1,000 iterations) to assess significance.
```

### 통계적으로 유의하지 않은 결과의 보고

통계적으로 유의하지 않은 결과라도 검증을 수행했다면 p-value와 검정 방법을 함께 표기합니다.

```
Although we tested for differences in PRS between groups, no significant
association was observed (p = 0.24, n = 500).
```

```
Sex ratios were similar across subtypes (p = 0.31, chi-square test).
```

### 비교 대상의 명확한 표기

무엇과 무엇을 비교했는지, 각 집단의 값이 얼마인지 빠뜨리지 않습니다. "De novo variants showed higher burden."처럼 비교 대상이 빠진 애매한 문장은 대조군과 각 집단의 평균값까지 적어 명확하게 고칩니다.

```
De novo variants showed higher burden in cases (mean = 2.3) compared to
controls (mean = 0.8, p < 0.001, t-test).
```

```
In children with autism, de novo PTVs were observed more frequently in females
than males in Korean cohort (RR = 2.0; 0.066 variants per female and 0.033 per
male; P = 0.11).
```

### "Significant"의 통계적 의미 구분

과학 논문에서 "significant"는 통계적 유의성을 뜻하는 용어입니다. 학생의 초고를 검토하며 학생에게 다음과 같이 짚어 주었습니다.

> "한 문장에 너무 많은 내용이 있지 않나요? 두 개는 다른 표현형이고, 각기 따로 설명을 할애할 수 있을 것 같아요."

> "그리고 'significant'를 말하면 통계값이 제시되어야 하는데요. 이런 것 포함. 투고하고자 하는 저널에 나온 다른 논문들 보고 포맷을 파악해보세요. 어떤 어떤 내용들이 들어가야 할지.."

따라서 "significant"는 통계값이 뒤따르는 통계적 유의성 서술에만 쓰고 일반적인 중요성이나 큰 차이를 말할 때는 "important", "notable", "substantial" 같은 단어를 고릅니다.

통계적 유의성을 말할 때:
```
Expression was significantly higher in cases (p < 0.05, t-test).
Male siblings had significantly higher scores for seven out of nine clinical
phenotypes related to autism core symptoms (p < 0.05).
```

일반적 중요성을 말할 때:
```
This finding is important for understanding sex-differential liability in autism.
This represents a notable difference from previous studies.
```
