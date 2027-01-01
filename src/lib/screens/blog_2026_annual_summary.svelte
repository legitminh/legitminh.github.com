<script lang="ts">
  import { t as translate } from '$lib/i18n.svelte';
  import vietnamese from '$lib/locales/screens/blog_2026_annual_summary.vi.json';
  const t = (source: string) => translate(source, vietnamese);
  import { Button, Heading, Indent, LineText, Link } from '@legitminh/keyflow';
</script>

<!-- from notework (2026.annual_summary, \pretty). minh wrote the english. -->
<LineText>{t("this is minh's annual summary for 2026")}</LineText>
<LineText><Heading level={2}>{t("spring")}</Heading></LineText>
<Indent>
  <LineText><Heading level={3}>{t("academic")}</Heading></LineText>
  <Indent>
    <LineText>{t("i locked in on college apps, got into georgia tech, uga, cornell, vanderbilt, rice. i also won a monitor at hackgwinnett, and left high school on a good note. i didn't apply to many other external scholarship, i just got 1 from georgia tech and 2 from cornell. in retrospect, i should've been more proactive in scholarship applications.")}</LineText>
  </Indent>
  <LineText><Heading level={3}>{t("work")}</Heading></LineText>
  <Indent>
    <LineText>{t("i wrapped up my two internships, one is game dev for university of south carolina research, the other is software dev for a startup in agentic orchestration that unfortunately failed. i also worked briefly for another startup a senior in my highschool referred me to, although that didn't go anywhere. another one was developing a discord bot for catchback, which was backed by yc.")}</LineText>
  </Indent>
</Indent>
<LineText><Heading level={2}>{t("summer")}</Heading></LineText>
<Indent>
  <LineText>{t("this summer, i went back to vietnam and also visited japan. i meticulously planned the japan trip with my sister, seeking to optimize our 7 days there. it went well, we missed some location, but the overall plan was helpful.")}</LineText>
  <!-- the japan note is not published yet. -->
  <LineText><Button disabled>{t("2026 japan · unavailable")}</Button></LineText>
</Indent>
<LineText><Heading level={2}>{t("fall+winter")}</Heading></LineText>
<Indent>
  <LineText><Heading level={3}>{t("social")}</Heading></LineText>
  <Indent>
    <LineText>{t("i learned from nhsga that admits to a program tend to have a discord server. i wanted to know some people early on so i'm not stranded on campus; therefore, i joined the cornell discord server, engineering instagram group, and was a \"founding member\" of smaller group of friends.")}</LineText>
    <LineText>{t("i made some other friends on campus too, but i have yet to achieve a strong relationship, like best friend level, with anyone in particular.")}</LineText>
    <LineText>{t("i didn't form strong connections with any technical and entrepreneurship organization on campus, largely because i didn't apply to + got rejected from most of them. i should do more research on recruitment during spring and get an edge on this. i believe these organizations would help a bit.")}</LineText>
    <LineText>{t("i returned to georgia for a long winter break and successfully initiated 2 hangouts with my 2 good friends from high school. although the 2nd hangout was motivated by two separate mistakes:")}</LineText>
    <Indent>
      <LineText>{t("me making the frame.world oneshot too long that we can't finish in the first hangout.")}</LineText>
      <LineText>{t("one friend (i won't disclose the name) accidentally took my beloved mechanical pencil. this is perhaps the only notable mood downturn in a whole month of continuous pleasantness, it is a good reminder on how much i love that pencil and how fortunate my lot is.")}</LineText>
    </Indent>
  </Indent>
  <LineText><Heading level={3}>{t("academic")}</Heading></LineText>
  <Indent>
    <LineText>{t("no issue, gsmst prepared me well for cornell, many of the content is also review.")}</LineText>
  </Indent>
  <LineText><Heading level={3}>{t("work")}</Heading></LineText>
  <Indent>
    <LineText>{t("i got a ta position for the spring semester. i also cold-emailed many professors for research, and got to do linguistic research with prof. rooth.")}</LineText>
  </Indent>
  <LineText><Heading level={3}>{t("personal growth")}</Heading></LineText>
  <Indent>
    <LineText>{t("i read slightly more, finishing the 2nd mistborn book (highly recommend). i became more adept at vibecoding, although my regular software dev might have decayed. i have a better understanding of an app's components: frontend, backend, api, shared ui components, platform agnostic core logic, etc.")}</LineText>
  </Indent>
  <LineText><Heading level={3}>{t("projects")}</Heading></LineText>
  <Indent>
    <LineText>{t("although i didn't do much world building, i did make some considerable improvements to frame world role playing system and improved the sign language and visual language for nhalang.")}</LineText>
    <LineText>{t("i also developed a new phonetic-based input method for vietnamese, which should make writing vietnamese much faster.")}</LineText>
    <LineText>{t("i vibe coded some drawing games like gartic phone and scribble.io to skip the ads and have more customization options. they are in ")}<Link href="https://legitminh.com/chaos.gallery/">{t("chaos gallery")}</Link></LineText>
    <LineText>{t("i implemented frameworld's gameplay on a website.")}</LineText>
  </Indent>
</Indent>
<LineText><Heading level={2}>{t("overview")}</Heading></LineText>
<Indent>
  <LineText><Heading level={3}>{t("outcome")}</Heading></LineText>
  <Indent>
    <LineText>{t("i've learned a lot this year, became more independent, took initiatives, and have reached a higher potential. based on my projections in from early 2026, i've overshot expectation.")}</LineText>
    <LineText>{t("i'm also happier, have more stable moods, have more things i enjoy, have healthier relationship with technology, read more, feel more at ease with the world.")}</LineText>
  </Indent>
  <LineText><Heading level={3}>{t("attributions")}</Heading></LineText>
  <Indent>
    <LineText>{t("i attribute this outcome to mostly luck with some element of skill.")}</LineText>
    <LineText><Heading level={4}>{t("luck")}</Heading></LineText>
    <Indent>
      <LineText>{t("i heard intro chemistry at cornell is brutal. i'm very fortunate to have earned a 5 on the ap exam despite my teacher not covering the full curriculum (missed almost the entire content on reaction and electrochem + a few more). i've guessed on many questions and leave others blank, so me getting a 5 is most likely me making very lucky guesses.")}</LineText>
      <LineText>{t("i'm grateful for the support of my family and the opportunity to live where i live, in this time in history.")}</LineText>
    </Indent>
    <LineText><Heading level={4}>{t("skill")}</Heading></LineText>
    <Indent>
      <LineText>{t("i did attempt to self study ap chem, so i didn't give up.")}</LineText>
      <LineText>{t("i'm still very capable and is a try-hard academically. i have consistent sleep and an active lifestyle")}</LineText>
      <LineText>{t("i took initiatives to meet new people, and took as many opportunities i got my hands on. this momentum fell off in the winter semester as i lose hope due to so many rejections.")}</LineText>
    </Indent>
  </Indent>
</Indent>
<LineText><Heading level={2}>{t("moving forward")}</Heading></LineText>
<Indent>
  <LineText><Heading level={3}>{t("systems")}</Heading></LineText>
  <Indent>
    <LineText>{t("i need better systems. plenty of time, i still sit down and not know what to do. i will develop this through use of technology, but also try more approaches to organize my life. i already have good upward momentum, i just need to be faster, more exposure, more power. many of these will come naturally through my time at cornell, but i need system that pushes me far beyond the curriculum. i must find joy in consistent challenges, venturing into unfamiliar territories, being more \"at ease with the world\".")}</LineText>
  </Indent>
  <LineText><Heading level={3}>{t("learning")}</Heading></LineText>
  <Indent>
    <LineText>{t("i will learn more cs. i'm still bullish on the future of technology and i enjoy it so far. i'll also get more progress on my conlang and try to do a high-impact project.")}</LineText>
  </Indent>
  <LineText><Heading level={3}>{t("marketing")}</Heading></LineText>
  <Indent>
    <LineText>{t("i need to be able to market my product. after i publish this blog, i plan to publish my other project on instagram and use shortform (ugh, reels) video content to promote myself. the challenge is not just the quality of the product or person, but the distribution / reach.")}</LineText>
  </Indent>
</Indent>
