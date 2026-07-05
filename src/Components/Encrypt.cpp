// #include<iostream>
// #include<string>
// using namespace std;

// string encryptdata(string b) {
// 	string output="";
// 	int length = b.length();
// 	for (int i = 0; i < length; i++) {
// 		int c = (b[i] + 3) % 26;
//         char newChar;
// 		if(c>='A' && c<='Z'){
//             newChar = c+'A';
//         }
//         else{
//             newChar = c+'a';
//        }
//        output = output+newChar;
// 	}
// 	return output;
// }
// int main() {
// 	string a,result;
// 	cout << "Enter a string" << endl;
// 	cin >> a;
// 	result=encryptdata(a);
// 	cout << result << endl;
// 	return 0;
// }

#include <iostream>
#include <string>
using namespace std;

string encryptdata(string b) {
    string output = "";
    int length = b.length();
    for (int i = 0; i < length; i++) {
        char c = b[i];
        if(c>='A' && c<='Z'){
        c = ((c - 'A') + 3) % 26 + 'A';
        }
        else{
            c = ((c - 'a') + 3) % 26 + 'a';
        }
        
        output =output+ c;
    }
    return output;
}

int main() {
    string a, result;
    cout << "Enter a string" << endl;
    cin >> a;
    result = encryptdata(a);
    cout << result << endl;
    return 0;
}
