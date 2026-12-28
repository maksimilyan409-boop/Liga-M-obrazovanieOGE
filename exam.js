"use strict";
(()=>{
const ids=[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95],["1.1","1.2","1.3","1.4","1.5","1.6","1.7","1.8","1.9","1.10","2.1","2.2","2.3","2.4","2.5","2.6","2.7","2.8","2.9","2.10","2.11","2.12","2.13","3.1","3.2","3.3","3.4","3.5","3.6","3.7","3.8","3.9","3.10","3.11","3.12","3.13","3.14","3.15","3.16","3.17","3.18","3.19","3.20","3.21","3.22","3.23","4.1","4.2","4.3","4.4","4.5","4.6","4.7","4.8","4.9","4.10","4.11","4.12","4.13","4.14","5.1","5.2","5.3","5.4","5.5","5.6","5.7","5.8","5.9","5.10","5.11","5.12","5.13","5.14","5.15","6.1","6.2","6.3","6.4","6.5","6.6","6.7","6.8","6.9","6.10","6.11","6.12","7.1","7.2","7.3","7.4","7.5","7.6","7.7","7.8","7.9","7.10","8.1","8.2","8.3","8.4","8.5","8.6","8.7","8.8","8.9","9.1","9.2","9.3","9.4","9.5","9.6","9.7","10.1","10.2","10.3","10.4","10.5","11.1","11.2","11.3","11.4","11.5","11.6","11.7","11.8","11.9","11.10","11.11","11.12","12.1","12.2","12.3","12.4","12.5","12.6","12.7","12.8","12.9","12.10","12.11","12.12","12.13","12.14","12.15","12.16","12.17","13.1","13.2","13.3","13.4","13.5","13.6","13.7","13.8","13.9","13.10","13.11","13.12","13.13","14.1","14.2","14.3","14.4","14.5","14.6","14.7","14.8","14.9","14.10","14.11","14.12","14.13"],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153]];
const common=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79];
const getBank={
  1:()=>FIPI1,
  2:()=>FIPI2,
  3:()=>FIPI3,
  4:()=>FIPI4,
  5:()=>FIPI5,
  6:()=>FIPI6,
  7:()=>FIPI7,
  8:()=>FIPI8,
  9:()=>FIPI9,
  10:()=>FIPI10,
  11:()=>FIPI11,
  12:()=>FIPI12,
  13:()=>FIPI13,
  14:()=>FIPI14,
  15:()=>FIPI15,
  16:()=>FIPI16,
  17:()=>FIPI17,
  18:()=>FIPI18,
  19:()=>FIPI19,
  20:()=>FIPI20,
  21:()=>FIPI21,
  22:()=>FIPI22,
  23:()=>FIPI23,
  24:()=>FIPI24,
  25:()=>FIPI25,
};
const storageKey="oge-mock-exam-v1", duration=235*60*1000;
let state=null, current=1, active=false, request=0, grading=false;
const cache=new Map();
const el=(tag,cls="",text)=>{const a=document.createElement(tag);a.className=cls;if(text!==undefined)a.textContent=String(text);return a;};
const button=(cls,text,fn)=>{const a=el("button",cls,text);a.type="button";a.onclick=fn;return a;};
function saveExam(){try{practiceStorage.setItem(storageKey,JSON.stringify(state));}catch{$("examNotice").textContent="Не удалось сохранить пробник в браузере.";}}
function readExam(){try{const x=JSON.parse(practiceStorage.getItem(storageKey)||"null");if(x&&Array.isArray(x.tasks)&&x.tasks.length===25&&x.tasks.every((id,i)=>ids[i].some(k=>String(k)===String(id)))&&["running","grading","finished"].includes(x.status)&&Number.isFinite(x.deadline)&&x.answers&&x.paper&&x.scores)return x;}catch{}return null;}
state=readExam();
function newExam(){
  if(state&&!confirm("Начать новый вариант? Предыдущий пробник будет заменён."))return;
  const pick=a=>a[Math.floor(Math.random()*a.length)], shared=pick(common);
  state={tasks:ids.map((a,i)=>i<5?shared:pick(a)),answers:{},paper:{},scores:{},grades:{},started:Date.now(),deadline:Date.now()+duration,status:"running",current:1};
  current=1;cache.clear();saveExam();showRun();
}
async function question(n){
  const id=state.tasks[n-1], k=n+":"+id;if(cache.has(k))return cache.get(k);
  await loadSection(n);
  const q=getBank[n]().find(x=>String(x.id)===String(id));if(!q)throw Error("Задание не найдено");
  cache.set(k,q);return q;
}
function leaveExam(){active=false;request++;$("examView").hidden=true;$("examNav").classList.remove("active");}
function openExam(){
  active=true;request++;sectionRequest++;lazyStatus("");show(false);
  for(const id of ["practiceView","progressView","teacherView","cloudView","mistakesView"])$(id).hidden=true;
  for(const id of ["practiceNav","progressNav","teacherNav","accountNav","mistakesNav"])$(id).classList.remove("active");
  $("examView").hidden=false;$("examNav").classList.add("active");
  if(state?.status==="running"||state?.status==="grading"||state?.status==="finished"){current=Math.max(1,Math.min(25,Number(state.current)||1));showRun();}
  else{$("examIntro").hidden=false;$("examRun").hidden=true;}
  window.scrollTo({top:0,behavior:"smooth"});
}
function showRun(){
  $("examIntro").hidden=true;$("examRun").hidden=false;
  if(state.status==="grading"||(state.status==="running"&&Date.now()>=state.deadline)){finish(false);return;}
  updateUI();showQuestion(current);
}
function tick(){
  if(!state||!active)return;
  if(state.status==="running"){
    const left=Math.max(0,Math.ceil((state.deadline-Date.now())/1000));
    $("examTimer").textContent=[Math.floor(left/3600),Math.floor(left%3600/60),left%60].map(v=>String(v).padStart(2,"0")).join(":");
    $("examTimer").classList.toggle("urgent",left<=600);
    if(!left)finish(false);
  }else if(state.status==="finished"){
    const elapsed=Math.max(0,Math.floor((state.ended-state.started)/1000));
    $("examTimer").textContent=[Math.floor(elapsed/3600),Math.floor(elapsed%3600/60),elapsed%60].map(v=>String(v).padStart(2,"0")).join(":");
    $("examTimer").classList.remove("urgent");
  }
}
function updateUI(){
  if(!state)return;
  const done=state.status==="finished", locked=state.status==="grading";
  $("examTimerLabel").textContent=done?"Затрачено времени":"Осталось времени";
  $("examCompleted").textContent=(Object.values(state.answers).filter(x=>String(x).trim()).length+Object.values(state.paper).filter(Boolean).length)+" / 25";
  $("examFinish").textContent=done?"Новый вариант":"Завершить экзамен";
  $("examFinish").disabled=locked;
  $("examResult").hidden=!done;
  if(done)renderResult();
  for(let n=1;n<=25;n++){
    const b=numberButtons[n];const filled=n<=19?!!state.answers[n]?.trim():!!state.paper[n];
    b.className="exam-number"+(n===current?" active":"")+(done&&n<=19?(state.grades[n]?.correct?" right":" wrong"):filled?" done":"");
    b.disabled=locked;b.setAttribute("aria-current",String(n===current));
  }
  tick();
}
function updateAnswer(value){
  if(!state||state.status!=="running"||current>19)return;
  if(Date.now()>=state.deadline){finish(false);return;}
  state.answers[current]=String(value).slice(0,80);saveExam();updateUI();
}
function addDiagram(box,src,alt,cls="diagram7"){
  if(!src)return;
  const d=el("div",cls), scroll=el("div","diagram-scroll"),img=el("img");img.src=src;img.alt=alt;scroll.append(img);
  const zoom=button("secondary diagram-zoom","Увеличить рисунок",()=>{const v=d.classList.toggle("zoomed");zoom.textContent=v?"Уменьшить рисунок":"Увеличить рисунок";});
  d.append(scroll,zoom);box.append(d);
}
const mathStage=(box,math,cls="formula8")=>{const s=el("div","math-stage stage8"),m=el("div",cls);m.append(math);s.append(m);box.append(s);};
function renderPractical(box,q,n){
  const commonNodes=[];let show=true;
  if(n>1){
    const toggle=button("secondary source-toggle","Скрыть общее условие",()=>{show=!show;for(const p of commonNodes)p.hidden=!show;toggle.textContent=show?"Скрыть общее условие":"Показать общее условие";toggle.setAttribute("aria-expanded",String(show));});
    toggle.setAttribute("aria-expanded","true");box.append(toggle);
  }
  for(const b of q.blocks)appendPracticalBlock(box,q,b,commonNodes);
}
function choiceBox(box,q,n,ctx=null){
  const chosen=()=>ctx?String(ctx.value??""):String(state.answers[n]??"");const enabled=()=>ctx?!!ctx.editable:state.status==="running";
  const options=el("div","options7"+(n===13?" options13"+(q.options.some(o=>o.image)?" pictorial13":""):""));
  for(let i=1;i<=4;i++){
    const b=button("option7"+(n===13?" option13":""),"",()=>{if(!enabled()||(!ctx&&current!==n))return;if(ctx)ctx.onChoose(String(i));else{$("examAnswer").value=String(i);updateAnswer(String(i));}for(const [j,c] of [...options.children].entries()){c.classList.toggle("selected",j+1===i);c.setAttribute("aria-pressed",String(j+1===i));}});
    const label=el("span","choice-label",i),v=el("span","choice-value"+(n===13?" choice13":""));
    if(n===7)v.append(mathRow7(q.options[i]));
    else {const c=q.options[i-1];if(c.image){const img=el("img");img.src=IMG13[c.image];img.alt="Вариант "+i;v.append(img);}else if(c.tokens.length===1&&typeof c.tokens[0]==="string"&&/нет/i.test(c.tokens[0]))v.append(el("span","",c.tokens[0]));else v.append(renderMath13(c.tokens));}
    b.append(label,v);b.setAttribute("aria-pressed",String(chosen()===String(i)));b.classList.toggle("selected",chosen()===String(i));b.disabled=!enabled();options.append(b);
  }box.append(options);
}
function drawQuestion(box,q,n,ctx=null){
  if(n<=5){const p=el("div","problem1");renderPractical(p,q,n);box.append(p);return;}
  if(n===6){box.append(el("h3","",q.targetDen?"Приведите результат к дроби со знаменателем "+q.targetDen+". Укажите числитель.":"Вычислите значение выражения."));mathStage(box,mathRow(q.tokens),"formula6");}
  if(n===7){box.append(el("h3","",q.prompt));if(q.question.length){const v=el("div","question7"+(q.g===14?" long":""));v.append(mathRow7(q.question));box.append(v);}if(q.images.length)addDiagram(box,IMG7[q.images[0]],"Координатная прямая");choiceBox(box,q,n,ctx);}
  if(n===8){box.append(el("h3","","Найдите значение выражения."));const {expr,cond}=split8(q.tokens);mathStage(box,renderMath8(expr));if(cond.length){const c=el("div","condition8"),v=el("div","formula8");v.append(renderMath8(cond));c.append(el("span","","При"),v);box.append(c);}}
  if(n===9){box.append(el("h3","","Решите уравнение."+(q.direction==="min"?" Укажите меньший корень.":q.direction==="max"?" Укажите больший корень.":"")));mathStage(box,renderMath8(q.tokens));}
  if(n===10){const p=el("div","problem10");p.append(el("span","",q.text+(q.event?" ":"")));if(q.event)p.append(renderEvent10(q.event),el("span","","."));box.append(p);if(q.image)addDiagram(box,IMG10[q.image],q.group,"diagram7 diagram10");}
  if(n===11){box.append(el("div","problem11",q.text));const d=el("div","diagram7 diagram11"),full=el("div","diagram-scroll full11"),mobile=el("div","mobile11"),scroll=el("div","graph-scroll11"),size=q.id<=26?"s3040":q.id<=49||q.id>=77?"s3160":"s3330",g=el("div","graph-crop11 "+size),c=el("div","choice-crop11 "+size);for(const [a,alt] of [[full,"Графики и варианты"],[g,"Графики А, Б, В"],[c,"Варианты 1–3"]]){const img=el("img");img.src=IMG11[q.image];img.alt=alt;a.append(img);}scroll.append(g);mobile.append(el("p","muted6","Прокручивайте графики вправо. Варианты 1–3 находятся ниже."),scroll,c);const z=button("secondary diagram-zoom","Увеличить графики",()=>{d.classList.toggle("zoomed");z.textContent=d.classList.contains("zoomed")?"Уменьшить графики":"Увеличить графики";});d.append(full,mobile,z);box.append(d);}
  if(n===12){box.append(el("div","problem12",q.intro));mathStage(box,renderMath8(q.formula),"formula8 formula12");box.append(el("div","problem12",q.question));if(q.condition){const d=el("div","condition12"),v=el("div","formula8 formula12");v.append(renderMath8(q.condition));d.append(v);box.append(d);}}
  if(n===13){box.append(el("h3","",q.prompt));if(q.tokens.length){const v=el("div","question7 question13");v.append(renderMath13(q.tokens));box.append(v);}if(q.image)addDiagram(box,IMG13[q.image],"Координатная прямая","diagram7 diagram13");choiceBox(box,q,n,ctx);}
  if(n===14)box.append(el("div","problem14",q.text));
  if(n>=15&&n<=18){const p=el("div","problem"+n);for(const part of q.parts){if(typeof part==="string")p.append(el("span","",part));else{const math=renderMath8(part.math);math.setAttribute("display","inline");p.append(math);}}box.append(p);const images={15:()=>IMG15,16:()=>IMG16,17:()=>IMG17,18:()=>IMG18};addDiagram(box,images[n]()[q.image],q.group,"diagram7 diagram"+n);}
  if(n===19){const p=el("div","problem19"),list=el("ol","statements19");p.append(el("p","question19",q.id<=88?"Какое утверждение верно? Запишите его номер.":"Какие утверждения верны? Запишите их номера подряд, без пробелов и запятых."));q.options.forEach(s=>list.append(el("li","",s)));p.append(list);box.append(p);}
  if(n===20||n===22){box.append(el("h3","",q.prompt));mathStage(box,n===20?renderMath13(q.tokens):renderMath22(q.tokens));}
  if(n===21||n===24)box.append(el("div","problem"+n,q.text));
  if(n===23||n===25){const p=el("div","problem"+n);(n===23?renderParts23:renderParts25)(p,q.parts);box.append(p);}
}
async function showQuestion(n){
  if(!active||!state||state.status==="grading")return;
  const t=++request;current=n;state.current=n;saveExam();updateUI();
  $("examTaskTitle").textContent="Задание №"+n;$("examNotice").textContent="Загружаем задание…";
  $("examQuestion").replaceChildren();$("examAnswerArea").hidden=true;$("examPaperArea").hidden=true;$("examReviewAnswer").hidden=true;
  $("examPrev").disabled=n===1;$("examNext").disabled=n===25;
  try{
    const q=await question(n);if(state.status==="finished"&&n===22)await loadSection(20);if(t!==request||!active)return;
    drawQuestion($("examQuestion"),q,n);$("examNotice").textContent="";
    if(state.status==="finished")review(q,n);
    else if(n<=19){$("examAnswerArea").hidden=false;$("examAnswer").value=state.answers[n]||"";}
    else {$("examPaperArea").hidden=false;$("examPaper").checked=!!state.paper[n];}
  }catch(e){if(t===request&&active){$("examNotice").textContent="Не удалось загрузить задание."; $("examQuestion").append(button("secondary","Повторить загрузку",()=>showQuestion(n)));console.error(e);}}
}
function grade(n,q,raw){
  if(!String(raw??"").trim())return false;
  raw=String(raw).trim();
  if(n===1)return normalize1(raw)===q.answer;
  if(n>=2&&n<=5){const norm={2:s=>normalize2(s),3:s=>normalize3(s),4:s=>normalize4(s),5:s=>normalize5(s)}[n],v=norm(raw);return v!==null&&[q.answer,...(q.alternatives||[])].some(a=>v===norm(a));}
  if(n===7||n===13)return /^[1-4]$/.test(raw)&&Number(raw)===q.answer;
  if(n===11)return normalizeMatch11(raw)===q.answer;
  if(n===19)return normalize19(raw)===q.answer;
  const v=normalizeNumber(raw);return v!==null&&Math.abs(v-normalizeNumber(q.answer))<1e-9;
}
async function finish(ask=true){
  if(!state||state.status==="finished"||grading)return;
  if(ask&&!confirm("Завершить пробный ОГЭ? Изменить ответы после завершения будет нельзя."))return;
  grading=true;request++;state.status="grading";state.ended=state.ended||Math.min(Date.now(),state.deadline);saveExam();
  $("examNotice").textContent="Проверяем ответы первой части…";$("examAnswerArea").hidden=true;$("examPaperArea").hidden=true;$("examQuestion").replaceChildren();$("examFinish").disabled=true;$("examPrev").disabled=true;$("examNext").disabled=true;
  for(const b of Object.values(numberButtons))b.disabled=true;
  try{
    for(let n=1;n<=19;n++){
      if(!state.answers[n]?.trim()){state.grades[n]={correct:false,blank:true};continue;}
      const q=await question(n);state.grades[n]={correct:grade(n,q,state.answers[n]),blank:false,expected:String(q.answer)};
    }
    state.status="finished";saveExam();if(active){updateUI();await showQuestion(current);}
  }catch(e){$("examNotice").textContent="Не удалось завершить проверку. Ответы сохранены.";$("examQuestion").replaceChildren(button("secondary","Повторить проверку",()=>finish(false)));console.error(e);}
  finally{grading=false;}
}
function review(q,n){
  const box=$("examReviewAnswer");box.replaceChildren();box.hidden=false;
  if(n<=19){box.append(el("strong","",state.grades[n]?.correct?"Верно · 1 балл":state.grades[n]?.blank?"Нет ответа · 0 баллов":"Неверно · 0 баллов"),el("span","","Твой ответ: "+(state.answers[n]||"—")),el("span","","Правильный ответ: "+[q.answer,...(q.alternatives||[])].join(" или ")));return;}
  box.append(el("strong","","Самопроверка · 0–2 балла"));
  if(n===24)box.append(el("p","muted","В исходном сборнике нет готового доказательства. Попроси преподавателя проверить своё решение."));
  else {const value=el("div","");if(n===20||n===22)value.append(renderMath8(solutionTokens20(q.answer)));else if(n===23||n===25)(n===23?renderParts23:renderParts25)(value,q.answer);else value.textContent=q.answer;box.append(el("span","","Ответ:"),value);}
  const label=el("label","","Балл за оформление и решение"),select=el("select");for(const [v,t] of [["","Не проверено"],["0","0 баллов"],["1","1 балл"],["2","2 балла"]]){const o=el("option","",t);o.value=v;select.append(o);}select.value=state.scores[n]===undefined?"":String(state.scores[n]);select.onchange=()=>{if(select.value==="")delete state.scores[n];else state.scores[n]=Number(select.value);saveExam();renderResult();};label.append(select);box.append(label,el("span","muted","Сверка ответа не заменяет оценку полного решения."));
}
function renderResult(){
  const box=$("examResult"),first=Object.values(state.grades).filter(r=>r.correct).length,second=Object.values(state.scores).reduce((a,b)=>a+Number(b),0),checked=Object.keys(state.scores).length;
  box.replaceChildren(el("h3","","Результаты пробного ОГЭ"));
  const m=el("div","exam-result-metrics");for(const [a,b] of [[first+" / 19","Первая часть"],[second+" / 12","Самооценка второй части"],[(first+second)+" / 31",checked===6?"Итог (самооценка)":"Предварительный итог"]]){const d=el("div");d.append(el("strong","",a),el("span","",b));m.append(d);}box.append(m,el("p","muted","Проверено заданий второй части: "+checked+" из 6. Результат сохранён в этом браузере."));
  const details=el("details"),summary=el("summary","","Ответы первой части");details.append(summary);const table=el("table","exam-result-table"),head=el("tr");for(const s of ["№","Твой ответ","Результат"])head.append(el("th","",s));table.append(head);
  for(let n=1;n<=19;n++){const r=el("tr"),a=el("td");a.append(button("","№"+n,()=>showQuestion(n)));r.append(a,el("td","",state.answers[n]||"—"),el("td","",state.grades[n]?.correct?"Верно":state.grades[n]?.blank?"Нет ответа":"Неверно"));table.append(r);}details.append(table);box.append(details);
}
const numberButtons={};
for(let n=1;n<=25;n++){const b=button("exam-number",n,()=>showQuestion(n));numberButtons[n]=b;$(n<=19?"examNumbersOne":"examNumbersTwo").append(b);}
$("examNav").onclick=openExam;
$("examStart").onclick=newExam;
$("examResume").onclick=showRun;
$("examFinish").onclick=()=>state?.status==="finished"?newExam():finish();
$("examPrev").onclick=()=>showQuestion(Math.max(1,current-1));
$("examNext").onclick=()=>showQuestion(Math.min(25,current+1));
$("examAnswer").oninput=()=>updateAnswer($("examAnswer").value);
$("examAnswer").onkeydown=e=>{if(e.key==="Enter"&&current<25){e.preventDefault();showQuestion(current+1);}};
$("examPaper").onchange=()=>{if(state?.status!=="running")return;if(Date.now()>=state.deadline){finish(false);return;}state.paper[current]=$("examPaper").checked;saveExam();updateUI();};
for(const id of ["practiceNav","progressNav","teacherNav","accountNav","mistakesNav","cloudProgressLink","homeworkNav"])$(id).addEventListener("click",leaveExam);
$("examNav").addEventListener("click",()=>{$("mistakesNav").classList.remove("active");});
window.OGEQuestionUI={load:async(n,id)=>{await loadSection(n);const q=getBank[n]().find(x=>String(x.id)===String(id));if(!q)throw Error("Задание не найдено");return q;},draw:drawQuestion,answer:(box,q,n)=>{const a=el("div");if(n===23||n===25)(n===23?renderParts23:renderParts25)(a,q.answer);else a.textContent=String(q.answer??"");box.append(a);}};
setInterval(tick,1000);
})();
