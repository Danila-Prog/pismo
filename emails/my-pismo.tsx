import {
  Body,
  Container,
  Column,
  Row,
  Head,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
  Hr,
  Tailwind,
  Heading,
} from "@react-email/components";

interface RegistrationEmailProps {
  username?: string;
  code?: string[];
}
const baseUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "";

export default function RegistrationEmail({
  username = "[Username]",
  code = ["1", "2", "3", "4", "5", "6"],
}: RegistrationEmailProps) {
  const codeDigits = code.length === 6 ? code : ["1", "2", "3", "4", "5", "6"];

  return (
    <Html lang="en">
      <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700&family=DM+Sans:wght@100;200;300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>
      <Tailwind
        config={{
          theme: {
            extend: {
              colors: {
                "my-green": "#1fbb74",
                "my-gray": "#A8A8A8",
              },
              fontFamily: {
                inter: ["Inter", "sans-serif"],
                dmsans: ["DM Sans", "sans-serif"],
              },
            },
          },
        }}
      >
        <Body className="bg-[#070707] px-[30px] py-[20px] ">
          <Section className="max-w-[361px]">
            <Row>
              <Column>
                <Img
                  alt="Логотип Earth's Network"
                  width="107"
                  height="42"
                  src={`${baseUrl}/static/earth-logo.png`}
                  className="text-white"
                />
              </Column>

              <Column align="right">
                <Row align="right">
                  <Link
                    className="text-my-green font-bold px-[24px] py-[7px] border border-my-green rounded-[8px] text-[11px] [text-decoration:none] font-dmsans"
                    href="#"
                  >
                    Get started
                  </Link>
                </Row>
              </Column>
            </Row>
          </Section>

          <Container className="text-white max-w-[361px] mb-[40px]">
            <Heading className="font-dmsans font-light text-[19px]">
              Hello, <span className="text-my-green">{username}</span>, <br />
              <span className="text-[15px]">
                Thank you for registering with 
                <span className="text-my-green"> Earth’sNetwork.</span>
              </span>
            </Heading>

            <Text className="font-dmsans font-light text-[12px] text-my-gray">
              Your 6-digit registration code is:
            </Text>

            <table width="100%">
              <tr>
                {codeDigits.map((code) => (
                  <td align="center">
                    <Text className="w-[39px] h-[39px] border-2 border-[#1E1E23] rounded-[8px] text-[16px] font-dmsans text-medium my-auto leading-[39px]">
                      {code}
                    </Text>
                  </td>
                ))}
              </tr>
            </table>

            <Text className="font-dmsans font-light text-[12px] text-my-gray leading-[1.3]">
              Please enter this code into the password reset form to confirm
              your account.
            </Text>

            <Section>
              <Text className="font-inter font-light text-[12px] text-my-gray leading-[1.3] mt-0 mb-[5px]">
                Important Information:
              </Text>

              <Row className="pl-[12px] mb-[3px]">
                <Column
                  width="4"
                  height="4"
                  align="center"
                  valign="middle"
                  className="pr-[8px] h-[4px] w-[4px]"
                >
                  <Row>
                    <Column
                      align="center"
                      valign="middle"
                      width="4"
                      height="4"
                      className="h-[4px] w-[4px] rounded-full bg-white "
                    ></Column>
                  </Row>
                </Column>

                <Column valign="top">
                  <Text className="m-0 font-inter font-light text-[12px]  text-my-gray leading-[1.3]">
                    <span className="text-white">This code</span> will expire
                    in <span className="text-my-green">10 minutes</span> for
                    your security.
                  </Text>
                </Column>
              </Row>

              <Row className="pl-[12px]">
                <Column
                  width="4"
                  height="4"
                  align="center"
                  valign="top"
                  className="pr-[8px] h-[4px] w-[4px] pt-[4px]"
                >
                  <Row>
                    <Column
                      align="center"
                      valign="middle"
                      width="4"
                      height="4"
                      className="h-[4px] w-[4px] rounded-full bg-white "
                    ></Column>
                  </Row>
                </Column>

                <Column valign="top">
                  <Text className="m-0 font-inter font-light text-[12px]  text-my-gray leading-[1.3]">
                    <span className="text-white">If you did not</span> request
                    this code, please{" "}
                    <span className="text-my-green">ignore this </span>
                     email or{" "}
                    <span className="text-white">
                      contact our support team
                    </span>{" "}
                    immediately.
                  </Text>
                </Column>
              </Row>
            </Section>

            <Text className="max-w-[236px] font-inter font-light text-[12px]  text-my-gray leading-[1.3] mb-[40px]">
              Need help? <br />
              <span className="text-white">If you have any questions</span> or
              need assistance, <span className="text-white">feel free</span> to
              reach out to us at:{" "}
              <Link href="#" className="text-my-green underline">
                support@earths.network
              </Link>
            </Text>

            <Text className="font-inter font-light text-[12px] leading-[1.3] m-0">
              Best regards, <br /> The{" "}
              <span className="text-my-green">Earth’sNetwork</span> Team
            </Text>
          </Container>

          <Section className="max-w-[361px]">
            <Heading
              as="h2"
              className="text-center text-[24px] font-inter text-transparent mt-0 mb-[11px]"
              style={{
                background:
                  "linear-gradient(170deg, #ffffff 10%, #71717a 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Let's change the world
            </Heading>
            <Text className="text-white font-dmsans font-light text-center m-0 leading-[1.3]">
              Earth's Network
              <span className="text-my-gray"> Is where </span>
              developers and startup founders{" "}
              <span className="text-my-gray">
                connect, collaborate, and launch meaningful products
              </span>{" "}
              together.
            </Text>

            <Hr
              className="my-[15px] border-t-none border-none h-[2px]"
              style={{
                background:
                  "linear-gradient(90deg, black 0%, #1fbb74 50%, black 100%)",
              }}
            />

            <Img
              alt="Логотип Earth's Network"
              width="107"
              height="42"
              src={`${baseUrl}/static/earth-logo.png`}
              className="text-white mx-auto mb-[13px]"
            />
            <Row align="center" width="140px">
              <Column align="center">
                <Link href="#">
                  <Img
                    alt="Твиттер Earth's Network"
                    width="20"
                    height="20"
                    src={`${baseUrl}/static/x.svg`}
                    className="text-white"
                  />
                </Link>
              </Column>

              <Column align="center">
                <Link href="#">
                  <Img
                    alt="Инстаграм Earth's Network"
                    width="20"
                    height="20"
                    src={`${baseUrl}/static/instagram.svg`}
                    className="text-white"
                  />
                </Link>
              </Column>

              <Column align="center">
                <Link href="#">
                  <Img
                    alt="Тик Ток Earth's Network"
                    width="20"
                    height="20"
                    src={`${baseUrl}/static/tiktok.svg`}
                    className="text-white"
                  />
                </Link>
              </Column>
            </Row>

            <Hr
              className="w-[80%] mt-[18px] border-t-none border-none h-[2px]"
              style={{
                background:
                  "linear-gradient(90deg, black 0%, #1fbb74 50%, black 100%)",
              }}
            />
          </Section>

          <Section className="max-w-[361px]">
            <table width="100%">
              <tr>
                <td align="center">
                  <Link
                    href="#"
                    className="text-[11px] text-[#606060] font-dmsans [text-decoration:none] text-medium"
                  >
                    © 2026 Earth's
                  </Link>
                </td>

                <td align="center">
                  <Link
                    href="#"
                    className="text-[11px] text-[#606060] font-dmsans [text-decoration:none] text-medium"
                  >
                    Contact us
                  </Link>
                </td>

                <td align="center">
                  <Link
                    href="#"
                    className="text-[11px] text-[#606060] font-dmsans [text-decoration:none] text-medium"
                  >
                    Help Center
                  </Link>
                </td>
              </tr>
            </table>
          </Section>
        </Body>
      </Tailwind>
    </Html>
  );
}
