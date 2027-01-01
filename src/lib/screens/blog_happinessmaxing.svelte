<script lang="ts">
  import { t as translate } from '$lib/i18n.svelte';
  import vietnamese from '$lib/locales/screens/blog_happinessmaxing.vi.json';
  import sieuviet from '$lib/locales/sieuviet/blog_happinessmaxing.json';
  const t = (source: string) => translate(source, vietnamese, sieuviet);
  import { Heading, Indent, LineText } from '@legitminh/keyflow';
</script>

<!-- from notework (philosophy.happinessmaxing, \pretty). minh wrote both the english and the siêw việt. -->
<LineText>{t("nelson mandela: \"may your choices reflect your hopes, not your fears.\"")}</LineText>
<LineText><Heading level={2}>{t("objective")}</Heading></LineText>
<Indent>
  <LineText>{t("setup a framework for living a fulfilling life by just maximizing your happiness.")}</LineText>
</Indent>
<LineText><Heading level={2}>{t("decision making")}</Heading></LineText>
<Indent>
  <LineText><Heading level={3}>{t("how to find the way")}</Heading></LineText>
  <Indent>
    <LineText>{t("this is the classic exploitation versus exploration problem. you should start with trying many things, develop a good sense of what kind of things you enjoy. it should not be one thing. in fact, the more the better. be appreciative of the food you get to eat, the environment you get to live in, the hobby you can afford, the knowledge you have access to. example: i generally enjoy complexity and multi-layered abstractions, so i enjoy math puzzles, programming challenges, music, philosophy, and visual art. i specifically enjoy designing and learning about a coherent framework for problem solving or building, like a keyboard native ui framework, re-deriving how perspective works, and even modelling philosophy with math equations.")}</LineText>
    <LineText>{t("afterwards, just do what you like, improving daily. if you are good at many things, you have plenty of opportunities to make a profit and build long term value. if you happen to only enjoy pointless activities, you might need to try more stuff, do what you must do and reward yourself later.")}</LineText>
  </Indent>
  <LineText>{t("it's easy to tell people to chase their dreams, do what make them happy, etc. often, these plans are not followed through due to practical concerns:")}</LineText>
  <Indent>
    <LineText><Heading level={4}>{t("if i leave my job to start a business, what if i become homeless?")}</Heading></LineText>
    <Indent>
      <LineText>{t("if you have such little faith in yourself, then maybe starting a business is not for you. you don't need to \"start your own thing\" to live a happy life, it's just trendy. plenty of people prefer certainty, but that doesn't mean being trapped in a corporate rat race either.")}</LineText>
    </Indent>
    <LineText><Heading level={4}>{t("don't i have to think of the future?")}</Heading></LineText>
    <Indent>
      <LineText>{t("yes. i'm not advocating for binging movie for 6 hr a day because you enjoy it. i doubt it would be fun after a few hours anyways. according to the chaos theory of happiness, you would want to spice things up with challenge, novelty, and something meaningful in a longer time horizon. you don't just want happiness now, you want to maximize the happiness integral. you do want to discount future happiness; however, since we all suck at predicting the future. that is why you need a healthy balance of long term planning and humility to just live now and live it to the fullest. to find this balance, just try planning and reflecting upon several time horizons, like each week, month, year, reflect on your strategy of the previous timespan and then plan for the next timespan.")}</LineText>
    </Indent>
    <LineText><Heading level={4}>{t("i must make sacrifices, doing things i don't enjoy now so i can save up the money to enjoy life later.")}</Heading></LineText>
    <Indent>
      <LineText>{t("yes, you might, but remember that your life is very much finite. you don't want to keep living in preparation for a life you deserve. just go live the life you deserve as soon as possible. many people prepare for a career they don't even enjoy, just so they can retire early, or live in the home they want. there are other routes more direct, and there are other routes that are more flexible than just grinding. living well is less of grinding and more like flowing from a challenge you choose to the next. you might hit rock, but, then, you are flowing through it anyways.")}</LineText>
    </Indent>
    <LineText><Heading level={4}>{t("what if what i want changes?")}</Heading></LineText>
    <Indent>
      <LineText>{t("it is easier to steer your life when you have momentum. when you are already chasing your dream, you have much more flexibility to modify it, and your modifying would be far better informed than changing your dream without doing any work towards it in the first place.")}</LineText>
    </Indent>
  </Indent>
</Indent>
<LineText><Heading level={2}>{t("authority")}</Heading></LineText>
<Indent>
  <LineText>{t("no, i don't have any authority to write this. i'm not successful and i've not lived very long to have credibility. this is more of a self note, telling myself to live in the present. i have no proof of truth.")}</LineText>
</Indent>
<LineText><Heading level={2}>{t("background")}</Heading></LineText>
<Indent>
  <LineText>{t("practice my first vietnamese translation for siewviet")}</LineText>
</Indent>
