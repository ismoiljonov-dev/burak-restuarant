import React, { useState } from "react";
import logo from "../../assets/logo.png";

import {
    Box,
    Container,
    Grid,
    Typography,
    IconButton,
    Link,
    Collapse,
    useTheme,
    useMediaQuery,
} from "@mui/material";

import { styled } from "@mui/material/styles";

import {
    FaFacebook,
    FaTwitter,
    FaInstagram,
    FaLinkedin,
    FaChevronDown,
    FaChevronUp,
} from "react-icons/fa";

// ================= STYLED COMPONENTS =================

const StyledFooter = styled("footer")(({ theme }) => ({
    backgroundColor: '#343434',
    paddingTop: theme.spacing(6),
    paddingBottom: theme.spacing(2),
    marginTop: "50px",
    boxShadow: "0px -2px 10px rgba(0,0,0,0.1)",
}));

const FooterLink = styled(Link)(({ theme }) => ({
    color: '#E3C08D',
    textDecoration: "none",
    transition: "0.3s",

    "&:hover": {
        color: '#E3C08D',
    },
}));

const SocialButton = styled(IconButton)(() => ({
    transition: "0.3s",

    "&:hover": {
        transform: "scale(1.15)",
    },
}));

// ================= MAIN COMPONENT =================

const Footer = () => {
    const theme = useTheme();

    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

    const [expandedSections, setExpandedSections] = useState({});

    const footerSections = {
        company: {
            title: "Company",
            links: ["About Us", "Careers", "Press", "Blog"],
        },

        product: {
            title: "Product",
            links: ["Features", "Pricing", "Documentation", "Resources"],
        },

        support: {
            title: "Support",
            links: ["Help Center", "Community", "Contact Us", "Status"],
        },

        legal: {
            title: "Legal",
            links: [
                "Privacy Policy",
                "Terms of Service",
                "Cookie Policy",
                "Compliance",
            ],
        },
    };

    const toggleSection = (section) => {
        setExpandedSections((prev) => ({
            ...prev,
            [section]: !prev[section],
        }));
    };

    return (
        <StyledFooter sx={{ width: "100%" , maxWidth: "1920px" , display:"flex" , justifyContent: "center" , margin: "0 auto" }}>
            <Container maxWidth="lg">
                <Grid container spacing={4}>

                    {/* LEFT SIDE */}
                    <Grid item xs={12} sm={6} md={3}>
                        <Box>
                            <img
                                src={logo}
                                alt="logo"
                                style={{
                                    width: "120px",
                                    //   borderRadius: "10px",
                                }}
                            />

                            <Typography
                                variant="body2"
                                sx={{ mt: 2 , color: "#E3C08D" }}
                            >
                                Creating innovative solutions for tomorrow's challenges.
                            </Typography>
                        </Box>
                    </Grid>

                    {/* FOOTER LINKS */}
                    {Object.entries(footerSections).map(([key, section]) => (
                        <Grid item xs={12} sm={6} md={2} key={key}>
                            <Typography
                                variant="h6"
                                gutterBottom
                                sx={{
                                    color: "#E3C08D",
                                    cursor: isMobile ? "pointer" : "default",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                }}
                                onClick={() => isMobile && toggleSection(key)}
                            >
                                {section.title}

                                {isMobile &&
                                    (expandedSections[key] ? (
                                        <FaChevronUp size={14} />
                                    ) : (
                                        <FaChevronDown size={14} />
                                    ))}
                            </Typography>

                            <Collapse in={!isMobile || expandedSections[key]}>
                                {section.links.map((link) => (
                                    <Box key={link} mb={1}>
                                        <FooterLink href="#">
                                            <Typography variant="body2">
                                                {link}
                                            </Typography>
                                        </FooterLink>
                                    </Box>
                                ))}
                            </Collapse>
                        </Grid>
                    ))}

                    {/* SOCIALS */}
                    <Grid item xs={12} sm={6} md={3}>
                        <Typography variant="h6" gutterBottom sx={{ color: "#E3C08D" }}>
                            Connect With Us
                        </Typography>

                        <Box sx={{ display: "flex", gap: 1 , color: "#E3C08D"   }}>
                            <SocialButton sx={{ color: "#E3C08D" }}>
                                <FaFacebook />
                            </SocialButton>

                            <SocialButton sx={{ color: "#E3C08D" }}>
                                <FaTwitter />
                            </SocialButton>

                            <SocialButton sx={{ color: "#E3C08D" }}>
                                <FaInstagram />
                            </SocialButton>

                            <SocialButton sx={{ color: "#E3C08D" }} >
                                <FaLinkedin />
                            </SocialButton>
                        </Box>
                    </Grid>
                </Grid>

                {/* BOTTOM */}
                <Box
                    sx={{
                        borderTop: "1px solid #343434",
                        mt: 4,
                        pt: 2,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexDirection: {
                            xs: "column",
                            sm: "row",
                        },
                        gap: 2,
                    }}
                >
                    <Typography variant="body2" color="text.secondary" sx={{ color: "#E3C08D" }}>
                        © {new Date().getFullYear()} Your Company.
                        All rights reserved.
                    </Typography>

                    <Box sx={{ display: "flex", gap: 2 , color: "#E3C08D" }}>
                        <FooterLink href="#">
                            Privacy Policy
                        </FooterLink>

                        <FooterLink href="#">
                            Terms of Service
                        </FooterLink>
                    </Box>
                </Box>
            </Container>
        </StyledFooter>
    );
};

export default Footer;